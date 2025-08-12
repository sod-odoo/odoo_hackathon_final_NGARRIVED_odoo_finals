#!/usr/bin/env python3
"""
Create database tables using Flask-SQLAlchemy
"""

import os
import sys
from pathlib import Path

# Add the current directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def create_tables():
    """Create database tables using Flask-SQLAlchemy"""
    
    try:
        from app import create_app, db
        
        # Create Flask app
        app = create_app()
        
        with app.app_context():
            # Create all tables
            db.create_all()
            print("✅ Database tables created successfully!")
            
            # Show created tables
            from sqlalchemy import inspect
            inspector = inspect(db.engine)
            tables = inspector.get_table_names()
            print(f"📋 Created tables: {tables}")
            
            return True
            
    except Exception as e:
        print(f"❌ Error creating tables: {e}")
        return False

def add_sample_data():
    """Add sample data to the database"""
    
    try:
        from app import create_app, db
        from app.models import User, UserRole, Facility, Court, Amenity, FacilityAmenity
        from werkzeug.security import generate_password_hash
        
        # Create Flask app
        app = create_app()
        
        with app.app_context():
            # Check if data already exists
            if User.query.count() > 0:
                print("📝 Sample data already exists, skipping...")
                return True
            
            # Add sample users
            users_data = [
                ('John Doe', 'john@example.com', 'TestPass123', UserRole.USER, True),
                ('Jane Smith', 'jane@example.com', 'TestPass123', UserRole.FACILITY_OWNER, True),
                ('Admin User', 'admin@quickcourt.com', 'TestPass123', UserRole.ADMIN, True)
            ]
            
            for name, email, password, role, verified in users_data:
                user = User(
                    full_name=name,
                    email=email,
                    role=role.value,  # Convert enum to string
                    is_email_verified=verified
                )
                user.set_password(password)
                db.session.add(user)
            
            db.session.commit()
            print("✅ Sample users added successfully!")
            
            # Add sample facilities
            jane_user = User.query.filter_by(email='jane@example.com').first()
            
            facilities_data = [
                (jane_user.id, 'Downtown Sports Center', 'Premium sports facility in the heart of the city', '123 Main St, Downtown', 'approved', 'Downtown', '+1234567890', 'info@downtownsports.com', '6:00 AM - 10:00 PM', True),
                (jane_user.id, 'Community Tennis Club', 'Friendly tennis club for all skill levels', '456 Oak Ave, Suburbs', 'approved', 'Suburbs', '+1234567891', 'info@tennisclub.com', '7:00 AM - 9:00 PM', False)
            ]
            
            for owner_id, name, description, address, status, short_location, phone, email, hours, featured in facilities_data:
                facility = Facility(
                    owner_id=owner_id,
                    name=name,
                    description=description,
                    address=address,
                    status=status,
                    short_location=short_location,
                    contact_phone=phone,
                    contact_email=email,
                    open_hours=hours,
                    featured=featured
                )
                db.session.add(facility)
            
            db.session.commit()
            print("✅ Sample facilities added successfully!")
            
            # Add sample courts
            downtown_facility = Facility.query.filter_by(name='Downtown Sports Center').first()
            tennis_club = Facility.query.filter_by(name='Community Tennis Club').first()
            
            courts_data = [
                (downtown_facility.id, 'Basketball Court 1', 'basketball', 25.00, True, 'Professional basketball court with wooden flooring'),
                (downtown_facility.id, 'Tennis Court 1', 'tennis', 30.00, True, 'Hard court tennis surface'),
                (downtown_facility.id, 'Badminton Court 1', 'badminton', 20.00, True, 'Indoor badminton court'),
                (tennis_club.id, 'Tennis Court 1', 'tennis', 35.00, True, 'Clay court tennis surface'),
                (tennis_club.id, 'Tennis Court 2', 'tennis', 35.00, True, 'Clay court tennis surface')
            ]
            
            for facility_id, name, sport_type, price, active, description in courts_data:
                court = Court(
                    facility_id=facility_id,
                    name=name,
                    sport_type=sport_type,
                    price_per_hour=price,
                    is_active=active,
                    description=description
                )
                db.session.add(court)
            
            db.session.commit()
            print("✅ Sample courts added successfully!")
            
            # Add sample amenities
            amenities_data = [
                ('Parking', 'Free parking available', 'car'),
                ('Shower', 'Clean shower facilities', 'shower'),
                ('Equipment Rental', 'Sports equipment available for rent', 'equipment'),
                ('Cafe', 'Refreshments and snacks', 'coffee'),
                ('WiFi', 'Free WiFi access', 'wifi')
            ]
            
            for name, description, icon in amenities_data:
                amenity = Amenity(name=name, description=description, icon=icon)
                db.session.add(amenity)
            
            db.session.commit()
            print("✅ Sample amenities added successfully!")
            
            # Add facility amenities
            downtown_facility = Facility.query.filter_by(name='Downtown Sports Center').first()
            tennis_club = Facility.query.filter_by(name='Community Tennis Club').first()
            
            parking = Amenity.query.filter_by(name='Parking').first()
            shower = Amenity.query.filter_by(name='Shower').first()
            equipment = Amenity.query.filter_by(name='Equipment Rental').first()
            cafe = Amenity.query.filter_by(name='Cafe').first()
            wifi = Amenity.query.filter_by(name='WiFi').first()
            
            facility_amenities_data = [
                (downtown_facility.id, parking.id),
                (downtown_facility.id, shower.id),
                (downtown_facility.id, equipment.id),
                (downtown_facility.id, cafe.id),
                (downtown_facility.id, wifi.id),
                (tennis_club.id, parking.id),
                (tennis_club.id, shower.id),
                (tennis_club.id, equipment.id)
            ]
            
            for facility_id, amenity_id in facility_amenities_data:
                facility_amenity = FacilityAmenity(
                    facility_id=facility_id,
                    amenity_id=amenity_id
                )
                db.session.add(facility_amenity)
            
            db.session.commit()
            print("✅ Sample facility amenities added successfully!")
            
            return True
            
    except Exception as e:
        print(f"❌ Error adding sample data: {e}")
        import traceback
        traceback.print_exc()
        return False

def main():
    """Main function"""
    print("🚀 QuickCourt Database Setup")
    print("=" * 50)
    
    # Create tables
    if create_tables():
        print("\n" + "=" * 50)
        print("📝 Adding sample data...")
        
        # Add sample data
        if add_sample_data():
            print("\n" + "=" * 50)
            print("🎉 Database setup complete!")
            print("You can now run your Flask application.")
            return True
        else:
            print("Failed to add sample data.")
            return False
    else:
        print("Failed to create tables.")
        return False

if __name__ == "__main__":
    success = main()
    if not success:
        exit(1)
