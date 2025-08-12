#!/usr/bin/env python3
"""
Seed script for QuickCourt database
Creates initial venues, courts, amenities, and sample data
"""

from app import create_app, db
from app.models import User, Facility, Court, Amenity, FacilityAmenity, Review
from datetime import datetime, timedelta
import random

def seed_database():
    """Seed the database with initial data"""
    app = create_app()
    
    with app.app_context():
        print("Starting database seeding...")
        
        # Clear existing data
        print("Clearing existing data...")
        Review.query.delete()
        FacilityAmenity.query.delete()
        Court.query.delete()
        Facility.query.delete()
        Amenity.query.delete()
        User.query.delete()
        
        # Create amenities
        print("Creating amenities...")
        amenities_data = [
            {'name': 'Parking', 'description': 'Free parking available', 'icon': 'car'},
            {'name': 'Shower', 'description': 'Clean shower facilities', 'icon': 'shower'},
            {'name': 'Locker Room', 'description': 'Secure locker rooms', 'icon': 'locker'},
            {'name': 'Equipment Rental', 'description': 'Sports equipment available for rent', 'icon': 'equipment'},
            {'name': 'Cafe', 'description': 'Refreshments and snacks', 'icon': 'coffee'},
            {'name': 'WiFi', 'description': 'Free WiFi access', 'icon': 'wifi'},
            {'name': 'First Aid', 'description': 'First aid kit available', 'icon': 'medical'},
            {'name': 'Lighting', 'description': 'Professional lighting for evening games', 'icon': 'lightbulb'}
        ]
        
        amenities = []
        for amenity_data in amenities_data:
            amenity = Amenity(**amenity_data)
            amenities.append(amenity)
            db.session.add(amenity)
        
        db.session.commit()
        print(f"Created {len(amenities)} amenities")
        
        # Create sample users
        print("Creating sample users...")
        users_data = [
            {
                'full_name': 'John Doe',
                'email': 'john@example.com',
                'password': 'password123',
                'role': 'user',
                'is_email_verified': True
            },
            {
                'full_name': 'Jane Smith',
                'email': 'jane@example.com',
                'password': 'password123',
                'role': 'user',
                'is_email_verified': True
            },
            {
                'full_name': 'Mike Johnson',
                'email': 'mike@example.com',
                'password': 'password123',
                'role': 'owner',
                'is_email_verified': True
            },
            {
                'full_name': 'Admin User',
                'email': 'admin@quickcourt.com',
                'password': 'admin123',
                'role': 'admin',
                'is_email_verified': True
            }
        ]
        
        users = []
        for user_data in users_data:
            user = User(
                full_name=user_data['full_name'],
                email=user_data['email'],
                role=user_data['role'],
                is_email_verified=user_data['is_email_verified']
            )
            user.set_password(user_data['password'])
            users.append(user)
            db.session.add(user)
        
        db.session.commit()
        print(f"Created {len(users)} users")
        
        # No demo facilities - only facility owners can add venues
        print("No demo facilities created - facility owners must add venues through the system")
        
        # Create empty facilities list for compatibility
        facilities = []
        
        # No demo courts, amenities, or reviews - these will be added by facility owners
        print("No demo courts, amenities, or reviews created")
        
        # Update facility ratings (no facilities to update)
        print("No facilities to update")
        
        db.session.commit()
        print("Database seeding completed successfully!")
        print("\nDemo Users:")
        print("Customer: john@example.com / password123")
        print("Customer: jane@example.com / password123")
        print("Facility Owner: mike@example.com / password123")
        print("\nNote: No demo venues are created. Facility owners must add venues through the system.")

if __name__ == '__main__':
    seed_database()
