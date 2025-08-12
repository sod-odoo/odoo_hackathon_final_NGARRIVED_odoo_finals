#!/usr/bin/env python3
"""
Simple QuickCourt Database Initialization Script
This script creates all tables without relying on .env file
"""

import os
import sys
import json
from datetime import datetime, time, date

# Add the current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set environment variables manually
os.environ['SECRET_KEY'] = 'test-secret-key-for-development'
os.environ['FLASK_ENV'] = 'development'
os.environ['DEBUG'] = 'True'
os.environ['DATABASE_URL'] = 'sqlite:///quickcourt.db'

from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash

# Create Flask app
app = Flask(__name__)
app.config['SECRET_KEY'] = 'test-secret-key-for-development'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///quickcourt.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize database
db = SQLAlchemy(app)

# Import models after db initialization
from models import User, Facility, Court, TimeSlot, Booking, Review, AdminLog, SystemSettings
from models import PaymentHistory, FacilityOperatingHours, BookingTimeSlots, UserActivityLog, FacilityAnalytics

def init_database():
    """Initialize the enhanced database with all tables"""
    print("🚀 Initializing Enhanced QuickCourt Database...")
    
    with app.app_context():
        # Create all tables
        print("📋 Creating database tables...")
        db.create_all()
        print("✅ All tables created successfully!")
        
        # Create default admin user
        print("👑 Creating default admin user...")
        admin_user = User(
            email='admin@quickcourt.com',
            full_name='System Administrator',
            role='admin',
            is_verified=True
        )
        admin_user.set_password('admin123')
        db.session.add(admin_user)
        
        # Create sample facility owner
        print("🏢 Creating sample facility owner...")
        owner_user = User(
            email='owner@quickcourt.com',
            full_name='John Facility Owner',
            role='facility_owner',
            is_verified=True,
            phone='+1234567890',
            address='123 Business St, City, State'
        )
        owner_user.set_password('owner123')
        db.session.add(owner_user)
        
        # Create sample regular user
        print("👤 Creating sample regular user...")
        regular_user = User(
            email='user@quickcourt.com',
            full_name='Jane Sports User',
            role='user',
            is_verified=True,
            phone='+1987654321',
            address='456 User Ave, City, State',
            favorite_sport='badminton',
            membership_level='premium'
        )
        regular_user.set_password('user123')
        db.session.add(regular_user)
        
        db.session.commit()
        print("✅ Sample users created successfully!")
        
        # Create sample facility
        print("🏟️ Creating sample facility...")
        sample_facility = Facility(
            name='Elite Sports Center',
            description='Premium sports facility with multiple courts and amenities',
            address='789 Sports Blvd, City, State',
            city='City',
            state='State',
            zip_code='12345',
            country='USA',
            owner_id=owner_user.id,
            is_approved=True,
            approval_date=datetime.utcnow(),
            approval_admin_id=admin_user.id,
            status='approved',
            business_type='sports_center',
            established_date=date(2020, 1, 1),
            phone='+1555123456',
            email='info@elitesports.com',
            website='https://elitesports.com',
            emergency_contact='+1555123457',
            business_hours=json.dumps({
                'monday': {'open': '06:00', 'close': '22:00'},
                'tuesday': {'open': '06:00', 'close': '22:00'},
                'wednesday': {'open': '06:00', 'close': '22:00'},
                'thursday': {'open': '06:00', 'close': '22:00'},
                'friday': {'open': '06:00', 'close': '23:00'},
                'saturday': {'open': '07:00', 'close': '23:00'},
                'sunday': {'open': '07:00', 'close': '21:00'}
            }),
            peak_hours=json.dumps({
                'weekday_evening': {'start': '18:00', 'end': '21:00', 'multiplier': 1.5},
                'weekend_afternoon': {'start': '14:00', 'end': '18:00', 'multiplier': 1.3}
            }),
            amenities=json.dumps([
                'Parking', 'Shower Facilities', 'Equipment Rental', 'Pro Shop',
                'Café', 'WiFi', 'Air Conditioning', 'First Aid Kit'
            ]),
            additional_services=json.dumps([
                'Coaching Services', 'Equipment Rental', 'Event Hosting', 'Tournament Organization'
            ]),
            equipment_rental=True,
            coaching_services=True,
            event_hosting=True,
            rules='Please wear appropriate sports attire. No food on courts.',
            cancellation_policy='24-hour cancellation notice required for full refund.',
            refund_policy='Full refund within 24 hours, 50% refund within 12 hours.',
            age_restrictions='All ages welcome, minors must be accompanied by adults.',
            dress_code='Sports shoes required. No street shoes on courts.',
            base_pricing=json.dumps({
                'badminton': {'hourly': 25.0, 'daily': 150.0},
                'tennis': {'hourly': 35.0, 'daily': 200.0},
                'basketball': {'hourly': 30.0, 'daily': 180.0}
            }),
            discount_policies=json.dumps({
                'membership': '20% off for premium members',
                'bulk_booking': '15% off for 5+ hour bookings',
                'off_peak': '25% off during off-peak hours'
            }),
            membership_options=json.dumps({
                'basic': {'monthly': 49.99, 'yearly': 499.99, 'benefits': ['10% off bookings']},
                'premium': {'monthly': 79.99, 'yearly': 799.99, 'benefits': ['20% off bookings', 'Free equipment rental']},
                'vip': {'monthly': 129.99, 'yearly': 1299.99, 'benefits': ['30% off bookings', 'Priority booking', 'Free coaching session']}
            }),
            payment_methods=json.dumps(['credit_card', 'debit_card', 'cash', 'paypal']),
            social_media=json.dumps({
                'facebook': 'https://facebook.com/elitesports',
                'instagram': 'https://instagram.com/elitesports',
                'twitter': 'https://twitter.com/elitesports'
            }),
            promotional_offers=json.dumps([
                'First-time user: 50% off first booking',
                'Student discount: 15% off with valid ID',
                'Senior discount: 20% off for 65+'
            ]),
            featured_amenities=json.dumps([
                'Olympic-size swimming pool',
                'Professional-grade equipment',
                'Certified coaches available',
                'Tournament-grade courts'
            ])
        )
        db.session.add(sample_facility)
        db.session.commit()
        print("✅ Sample facility created successfully!")
        
        # Create sample courts
        print("🏸 Creating sample courts...")
        courts_data = [
            {
                'name': 'Badminton Court 1',
                'sport_type': 'badminton',
                'surface_type': 'synthetic',
                'court_size': '13.4m x 6.1m',
                'max_players': 4,
                'hourly_rate': 25.0,
                'is_active': True
            },
            {
                'name': 'Badminton Court 2',
                'sport_type': 'badminton',
                'surface_type': 'synthetic',
                'court_size': '13.4m x 6.1m',
                'max_players': 4,
                'hourly_rate': 25.0,
                'is_active': True
            },
            {
                'name': 'Tennis Court 1',
                'sport_type': 'tennis',
                'surface_type': 'hard_court',
                'court_size': '23.77m x 10.97m',
                'max_players': 4,
                'hourly_rate': 35.0,
                'is_active': True
            },
            {
                'name': 'Basketball Court',
                'sport_type': 'basketball',
                'surface_type': 'wooden',
                'court_size': '28.65m x 15.24m',
                'max_players': 10,
                'hourly_rate': 30.0,
                'is_active': True
            }
        ]
        
        for court_data in courts_data:
            court = Court(
                facility_id=sample_facility.id,
                **court_data
            )
            db.session.add(court)
        
        db.session.commit()
        print("✅ Sample courts created successfully!")
        
        # Create sample time slots
        print("⏰ Creating sample time slots...")
        time_slots_data = [
            {'start_time': time(6, 0), 'end_time': time(7, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(7, 0), 'end_time': time(8, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(8, 0), 'end_time': time(9, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(9, 0), 'end_time': time(10, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(10, 0), 'end_time': time(11, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(11, 0), 'end_time': time(12, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(12, 0), 'end_time': time(13, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(13, 0), 'end_time': time(14, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(14, 0), 'end_time': time(15, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(15, 0), 'end_time': time(16, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(16, 0), 'end_time': time(17, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(17, 0), 'end_time': time(18, 0), 'price': 20.0, 'is_available': True},
            {'start_time': time(18, 0), 'end_time': time(19, 0), 'price': 30.0, 'is_available': True},  # Peak hour
            {'start_time': time(19, 0), 'end_time': time(20, 0), 'price': 30.0, 'is_available': True},  # Peak hour
            {'start_time': time(20, 0), 'end_time': time(21, 0), 'price': 30.0, 'is_available': True},  # Peak hour
            {'start_time': time(21, 0), 'end_time': time(22, 0), 'price': 25.0, 'is_available': True},
        ]
        
        for slot_data in time_slots_data:
            time_slot = TimeSlot(
                court_id=1,  # Badminton Court 1
                date=date.today(),
                **slot_data
            )
            db.session.add(time_slot)
        
        db.session.commit()
        print("✅ Sample time slots created successfully!")
        
        # Create sample booking
        print("📅 Creating sample booking...")
        sample_booking = Booking(
            user_id=regular_user.id,
            court_id=1,
            facility_id=sample_facility.id,
            date=date.today(),
            start_time=time(18, 0),
            end_time=time(20, 0),
            duration_hours=2.0,
            total_amount=60.0,
            sport_type='badminton',
            player_count=2,
            special_requests='Please provide fresh shuttlecocks',
            equipment_rental=True,
            equipment_details=json.dumps(['Rackets', 'Shuttlecocks']),
            equipment_cost=10.0,
            payment_status='paid',
            payment_method='credit_card',
            transaction_id='TXN123456789',
            payment_date=datetime.utcnow(),
            final_amount=70.0,
            status='confirmed',
            booking_source='web',
            ip_address='192.168.1.1',
            user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        )
        db.session.add(sample_booking)
        db.session.commit()
        print("✅ Sample booking created successfully!")
        
        # Create sample review
        print("⭐ Creating sample review...")
        sample_review = Review(
            user_id=regular_user.id,
            facility_id=sample_facility.id,
            court_id=1,
            rating=5,
            comment='Excellent facility! Courts are well-maintained and staff is friendly.',
            is_verified=True
        )
        db.session.add(sample_review)
        db.session.commit()
        print("✅ Sample review created successfully!")
        
        # Create system settings
        print("⚙️ Creating system settings...")
        system_settings = [
            SystemSettings(key='site_name', value='QuickCourt', description='Website name', is_public=True),
            SystemSettings(key='maintenance_mode', value='false', description='Maintenance mode status', is_public=False),
            SystemSettings(key='max_booking_days_ahead', value='30', description='Maximum days ahead for booking', is_public=True),
            SystemSettings(key='cancellation_hours', value='24', description='Hours before booking for cancellation', is_public=True),
            SystemSettings(key='default_currency', value='USD', description='Default currency for pricing', is_public=True),
            SystemSettings(key='tax_rate', value='8.5', description='Default tax rate percentage', is_public=False),
            SystemSettings(key='peak_hour_multiplier', value='1.5', description='Price multiplier for peak hours', is_public=True),
            SystemSettings(key='equipment_rental_enabled', value='true', description='Enable equipment rental feature', is_public=True),
            SystemSettings(key='coaching_services_enabled', value='true', description='Enable coaching services', is_public=True),
            SystemSettings(key='google_oauth_enabled', value='true', description='Enable Google OAuth login', is_public=True),
            SystemSettings(key='sendgrid_enabled', value='true', description='Enable SendGrid email services', is_public=False)
        ]
        
        for setting in system_settings:
            db.session.add(setting)
        
        db.session.commit()
        print("✅ System settings created successfully!")
        
        # Update user and facility statistics
        print("📊 Updating statistics...")
        regular_user.update_booking_stats()
        sample_facility.update_facility_stats()
        print("✅ Statistics updated successfully!")
        
        print("\n🎉 Enhanced QuickCourt Database Initialization Complete!")
        print("\n📋 Database Summary:")
        print(f"   • Users: {User.query.count()}")
        print(f"   • Facilities: {Facility.query.count()}")
        print(f"   • Courts: {Court.query.count()}")
        print(f"   • Time Slots: {TimeSlot.query.count()}")
        print(f"   • Bookings: {Booking.query.count()}")
        print(f"   • Reviews: {Review.query.count()}")
        print(f"   • System Settings: {SystemSettings.query.count()}")
        
        print("\n🔑 Default Login Credentials:")
        print("   • Admin: admin@quickcourt.com / admin123")
        print("   • Owner: owner@quickcourt.com / owner123")
        print("   • User: user@quickcourt.com / user123")
        
        print("\n💡 Next Steps:")
        print("   1. Update your .env file with real API keys")
        print("   2. Run: python app_enhanced.py")
        print("   3. Test the enhanced features!")

if __name__ == '__main__':
    init_database()
