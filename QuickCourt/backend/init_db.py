#!/usr/bin/env python3
"""
Database Initialization Script for QuickCourt
Creates sample data for testing and development
"""

import os
import sys
from datetime import datetime, timedelta
from werkzeug.security import generate_password_hash

# Add the current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import app, db, User, Facility, Court, FacilityPhoto, Review

def create_sample_data():
    """Create sample data for the application"""
    print("🗄️  Creating sample data...")
    
    with app.app_context():
        # Create sample users
        print("👥 Creating sample users...")
        
        # Regular user
        user1 = User(
            email='john@example.com',
            password_hash=generate_password_hash('password123'),
            full_name='John Doe',
            role='user',
            is_verified=True
        )
        
        # Facility owner
        owner1 = User(
            email='sarah@example.com',
            password_hash=generate_password_hash('password123'),
            full_name='Sarah Wilson',
            role='facility_owner',
            is_verified=True
        )
        
        # Another facility owner
        owner2 = User(
            email='mike@example.com',
            password_hash=generate_password_hash('password123'),
            full_name='Mike Johnson',
            role='facility_owner',
            is_verified=True
        )
        
        db.session.add_all([user1, owner1, owner2])
        db.session.commit()
        
        print("✅ Sample users created")
        
        # Create sample facilities
        print("🏟️  Creating sample facilities...")
        
        facility1 = Facility(
            name='Elite Sports Center',
            description='Premium sports facility with multiple courts and amenities',
            address='123 Sports Avenue, Downtown',
            owner_id=owner1.id,
            is_approved=True
        )
        
        facility2 = Facility(
            name='Community Sports Hub',
            description='Affordable sports facility for the community',
            address='456 Community Street, Suburb',
            owner_id=owner2.id,
            is_approved=True
        )
        
        db.session.add_all([facility1, facility2])
        db.session.commit()
        
        print("✅ Sample facilities created")
        
        # Create sample courts
        print("🏸 Creating sample courts...")
        
        court1 = Court(
            name='Court A',
            sport_type='Badminton',
            price_per_hour=25.0,
            facility_id=facility1.id,
            operating_hours='6:00 AM - 10:00 PM'
        )
        
        court2 = Court(
            name='Court B',
            sport_type='Badminton',
            price_per_hour=25.0,
            facility_id=facility1.id,
            operating_hours='6:00 AM - 10:00 PM'
        )
        
        court3 = Court(
            name='Tennis Court 1',
            sport_type='Tennis',
            price_per_hour=40.0,
            facility_id=facility1.id,
            operating_hours='6:00 AM - 10:00 PM'
        )
        
        court4 = Court(
            name='Football Turf',
            sport_type='Football',
            price_per_hour=60.0,
            facility_id=facility2.id,
            operating_hours='7:00 AM - 11:00 PM'
        )
        
        court5 = Court(
            name='Basketball Court',
            sport_type='Basketball',
            price_per_hour=35.0,
            facility_id=facility2.id,
            operating_hours='6:00 AM - 10:00 PM'
        )
        
        db.session.add_all([court1, court2, court3, court4, court5])
        db.session.commit()
        
        print("✅ Sample courts created")
        
        # Create sample facility photos
        print("📸 Creating sample facility photos...")
        
        photo1 = FacilityPhoto(
            facility_id=facility1.id,
            photo_url='https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
            caption='Main entrance of Elite Sports Center'
        )
        
        photo2 = FacilityPhoto(
            facility_id=facility1.id,
            photo_url='https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800',
            caption='Badminton courts'
        )
        
        photo3 = FacilityPhoto(
            facility_id=facility2.id,
            photo_url='https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
            caption='Football turf'
        )
        
        db.session.add_all([photo1, photo2, photo3])
        db.session.commit()
        
        print("✅ Sample photos created")
        
        # Create sample reviews
        print("⭐ Creating sample reviews...")
        
        review1 = Review(
            user_id=user1.id,
            facility_id=facility1.id,
            rating=5,
            comment='Excellent facility with well-maintained courts. Staff is very friendly!'
        )
        
        review2 = Review(
            user_id=user1.id,
            facility_id=facility2.id,
            rating=4,
            comment='Great community facility. Good value for money.'
        )
        
        db.session.add_all([review1, review2])
        db.session.commit()
        
        print("✅ Sample reviews created")
        
        print("\n🎉 Sample data creation completed!")
        print("\n📋 Sample Accounts:")
        print("   User: john@example.com / password123")
        print("   Owner 1: sarah@example.com / password123")
        print("   Owner 2: mike@example.com / password123")
        print("   Admin: admin@quickcourt.com / admin123")

def main():
    """Main function"""
    print("🚀 QuickCourt Database Initialization")
    print("=" * 40)
    
    try:
        # Check if database exists
        if os.path.exists('quickcourt.db'):
            print("⚠️  Database already exists. This will add sample data to existing database.")
            response = input("Continue? (y/N): ")
            if response.lower() != 'y':
                print("❌ Operation cancelled")
                return
        
        create_sample_data()
        
    except Exception as e:
        print(f"❌ Error creating sample data: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
