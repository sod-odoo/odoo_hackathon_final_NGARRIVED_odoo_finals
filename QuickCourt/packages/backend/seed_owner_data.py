#!/usr/bin/env python3
"""
Seed script for QuickCourt Facility Owner demo data
This script creates sample facility owners, facilities, and courts for testing
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import create_app, db
from app.models import User, Facility, Court, Amenity, FacilityAmenity, Booking
from datetime import datetime, timedelta
import random

def seed_owner_data():
    """Seed the database with facility owner demo data"""
    app = create_app()
    
    with app.app_context():
        print("🌱 Seeding Facility Owner demo data...")
        
        # Create amenities if they don't exist
        amenities_data = [
            "Parking", "Shower", "Changing Room", "Equipment Rental", 
            "Pro Shop", "Cafe", "WiFi", "Air Conditioning", "Lighting",
            "Spectator Seating", "Scoreboard", "First Aid Kit"
        ]
        
        amenities = {}
        for amenity_name in amenities_data:
            amenity = Amenity.query.filter_by(name=amenity_name).first()
            if not amenity:
                amenity = Amenity(name=amenity_name, description=f"{amenity_name} available")
                db.session.add(amenity)
                db.session.flush()
            amenities[amenity_name] = amenity
        
        # Create facility owners
        owners_data = [
            {
                "full_name": "John Smith",
                "email": "john.smith@quickcourt.com",
                "password": "password123",
                "role": "facility_owner"
            },
            {
                "full_name": "Sarah Johnson",
                "email": "sarah.johnson@quickcourt.com",
                "password": "password123",
                "role": "facility_owner"
            },
            {
                "full_name": "Mike Davis",
                "email": "mike.davis@quickcourt.com",
                "password": "password123",
                "role": "facility_owner"
            }
        ]
        
        owners = []
        for owner_data in owners_data:
            # Check if owner already exists
            existing_owner = User.query.filter_by(email=owner_data['email']).first()
            if existing_owner:
                print(f"Owner {owner_data['full_name']} already exists, skipping...")
                owners.append(existing_owner)
                continue
            
            owner = User(
                full_name=owner_data['full_name'],
                email=owner_data['email'],
                role=owner_data['role'],
                is_email_verified=True  # Set to True for demo purposes
            )
            owner.set_password(owner_data['password'])
            db.session.add(owner)
            db.session.flush()
            owners.append(owner)
            print(f"✅ Created owner: {owner.full_name}")
        
        # No demo facilities - facility owners must add venues through the system
        print("No demo facilities created - facility owners must add venues through the system")
        facilities_data = []
        
        facilities = []
        for i, facility_data in enumerate(facilities_data):
            # Check if facility already exists
            existing_facility = Facility.query.filter_by(name=facility_data['name']).first()
            if existing_facility:
                print(f"Facility {facility_data['name']} already exists, skipping...")
                facilities.append(existing_facility)
                continue
            
            facility = Facility(
                owner_id=owners[i % len(owners)].id,
                name=facility_data['name'],
                description=facility_data['description'],
                address=facility_data['address'],
                short_location=facility_data['short_location'],
                contact_phone=facility_data['contact_phone'],
                contact_email=facility_data['contact_email'],
                open_hours=facility_data['open_hours'],
                status='approved'  # Set to approved for demo purposes
            )
            
            db.session.add(facility)
            db.session.flush()
            
            # Add amenities
            for amenity_name in facility_data['amenities']:
                if amenity_name in amenities:
                    facility_amenity = FacilityAmenity(
                        facility_id=facility.id,
                        amenity_id=amenities[amenity_name].id
                    )
                    db.session.add(facility_amenity)
            
            # Add sports supported to description
            sports_text = ", ".join(facility_data['sports_supported'])
            if facility.description:
                facility.description += f"\nSports: {sports_text}"
            else:
                facility.description = f"Sports: {sports_text}"
            
            facilities.append(facility)
            print(f"✅ Created facility: {facility.name}")
        
        # No demo courts - facility owners must add courts through the system
        print("No demo courts created - facility owners must add courts through the system")
        courts_data = []

        
        courts = []
        print("✅ No demo courts created")
        
        # No demo bookings - these will be created when customers book venues
        print("📅 No demo bookings created")
        
        # Commit all changes
        db.session.commit()
        print("🎉 Facility Owner demo data seeded successfully!")
        
        # Print summary
        print("\n📊 Seeding Summary:")
        print(f"   • {len(owners)} facility owners created")
        print(f"   • {len(facilities)} facilities created")
        print(f"   • {len(courts)} courts created")
        print(f"   • {len(amenities)} amenities available")
        print(f"   • 0 demo bookings created")
        
        print("\n🔑 Demo Login Credentials:")
        for owner in owners:
            print(f"   • {owner.full_name}: {owner.email} / password123")
        
        print("\n🌐 API Endpoints:")
        print(f"   • Owner Dashboard: GET /api/v1/owner/dashboard")
        print(f"   • List Facilities: GET /api/v1/owner/facilities")
        print(f"   • Create Facility: POST /api/v1/owner/facilities")
        print(f"   • Upcoming Bookings: GET /api/v1/owner/bookings/upcoming")
        print(f"   • Owner Profile: GET /api/v1/owner/profile")
        
        print("\n📝 Note: No demo venues are created. Facility owners must add venues through the system.")

if __name__ == '__main__':
    seed_owner_data()
