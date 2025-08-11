#!/usr/bin/env python3
"""
Database seeding script for QuickCourt
Populates the database with sample data for testing and development
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy.orm import Session
from app.config.database import SessionLocal, engine
from app.models.models import (
    User, Facility, Court, Amenity, FacilityAmenity, UserRole, FacilityStatus
)
from app.services.auth_service import get_password_hash
from datetime import datetime

def seed_database():
    db = SessionLocal()
    
    try:
        # Create admin user
        admin_user = User(
            email="admin@quickcourt.com",
            full_name="Admin User",
            hashed_password=get_password_hash("admin123"),
            role=UserRole.ADMIN,
            is_active=True,
            is_verified=True
        )
        db.add(admin_user)
        
        # Create facility owner
        facility_owner = User(
            email="owner@quickcourt.com",
            full_name="Facility Owner",
            hashed_password=get_password_hash("owner123"),
            role=UserRole.FACILITY_OWNER,
            is_active=True,
            is_verified=True
        )
        db.add(facility_owner)
        
        # Create regular user
        regular_user = User(
            email="user@quickcourt.com",
            full_name="Regular User",
            hashed_password=get_password_hash("user123"),
            role=UserRole.USER,
            is_active=True,
            is_verified=True
        )
        db.add(regular_user)
        
        db.commit()
        db.refresh(admin_user)
        db.refresh(facility_owner)
        db.refresh(regular_user)
        
        # Create amenities
        amenities = [
            Amenity(name="Parking", description="Free parking available", icon="🚗"),
            Amenity(name="Shower", description="Clean shower facilities", icon="🚿"),
            Amenity(name="Equipment Rental", description="Sports equipment available for rent", icon="🏸"),
            Amenity(name="Cafeteria", description="Food and beverages available", icon="🍔"),
            Amenity(name="WiFi", description="Free WiFi access", icon="📶"),
            Amenity(name="Air Conditioning", description="Climate controlled facilities", icon="❄️"),
            Amenity(name="Lighting", description="Professional lighting for evening games", icon="💡"),
            Amenity(name="Changing Rooms", description="Clean changing rooms", icon="👕"),
            Amenity(name="First Aid", description="First aid kit available", icon="🏥"),
            Amenity(name="Water Dispenser", description="Free drinking water", icon="💧")
        ]
        
        for amenity in amenities:
            db.add(amenity)
        
        db.commit()
        
        # Create facilities
        facilities = [
            Facility(
                name="Elite Sports Center",
                description="Premium sports facility with state-of-the-art courts and amenities",
                address="123 Sports Avenue, Downtown",
                latitude=40.7128,
                longitude=-74.0060,
                owner_id=facility_owner.id,
                status=FacilityStatus.APPROVED
            ),
            Facility(
                name="Community Sports Hub",
                description="Friendly community sports center perfect for casual players",
                address="456 Community Street, Midtown",
                latitude=40.7589,
                longitude=-73.9851,
                owner_id=facility_owner.id,
                status=FacilityStatus.APPROVED
            ),
            Facility(
                name="Pro Tennis Academy",
                description="Professional tennis training facility with expert coaches",
                address="789 Tennis Court Road, Uptown",
                latitude=40.7505,
                longitude=-73.9934,
                owner_id=facility_owner.id,
                status=FacilityStatus.PENDING
            )
        ]
        
        for facility in facilities:
            db.add(facility)
        
        db.commit()
        
        # Create courts
        courts = [
            # Elite Sports Center courts
            Court(
                name="Badminton Court 1",
                sport_type="Badminton",
                facility_id=facilities[0].id,
                price_per_hour=25.0,
                is_active=True
            ),
            Court(
                name="Badminton Court 2",
                sport_type="Badminton",
                facility_id=facilities[0].id,
                price_per_hour=25.0,
                is_active=True
            ),
            Court(
                name="Tennis Court 1",
                sport_type="Tennis",
                facility_id=facilities[0].id,
                price_per_hour=40.0,
                is_active=True
            ),
            Court(
                name="Table Tennis 1",
                sport_type="Table Tennis",
                facility_id=facilities[0].id,
                price_per_hour=15.0,
                is_active=True
            ),
            
            # Community Sports Hub courts
            Court(
                name="Badminton Court A",
                sport_type="Badminton",
                facility_id=facilities[1].id,
                price_per_hour=20.0,
                is_active=True
            ),
            Court(
                name="Badminton Court B",
                sport_type="Badminton",
                facility_id=facilities[1].id,
                price_per_hour=20.0,
                is_active=True
            ),
            Court(
                name="Tennis Court A",
                sport_type="Tennis",
                facility_id=facilities[1].id,
                price_per_hour=35.0,
                is_active=True
            ),
            
            # Pro Tennis Academy courts
            Court(
                name="Professional Court 1",
                sport_type="Tennis",
                facility_id=facilities[2].id,
                price_per_hour=60.0,
                is_active=True
            ),
            Court(
                name="Professional Court 2",
                sport_type="Tennis",
                facility_id=facilities[2].id,
                price_per_hour=60.0,
                is_active=True
            )
        ]
        
        for court in courts:
            db.add(court)
        
        db.commit()
        
        # Associate amenities with facilities
        facility_amenities = [
            # Elite Sports Center amenities
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[0].id),  # Parking
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[1].id),  # Shower
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[2].id),  # Equipment Rental
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[3].id),  # Cafeteria
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[4].id),  # WiFi
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[5].id),  # Air Conditioning
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[6].id),  # Lighting
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[7].id),  # Changing Rooms
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[8].id),  # First Aid
            FacilityAmenity(facility_id=facilities[0].id, amenity_id=amenities[9].id),  # Water Dispenser
            
            # Community Sports Hub amenities
            FacilityAmenity(facility_id=facilities[1].id, amenity_id=amenities[0].id),  # Parking
            FacilityAmenity(facility_id=facilities[1].id, amenity_id=amenities[1].id),  # Shower
            FacilityAmenity(facility_id=facilities[1].id, amenity_id=amenities[4].id),  # WiFi
            FacilityAmenity(facility_id=facilities[1].id, amenity_id=amenities[5].id),  # Air Conditioning
            FacilityAmenity(facility_id=facilities[1].id, amenity_id=amenities[6].id),  # Lighting
            FacilityAmenity(facility_id=facilities[1].id, amenity_id=amenities[7].id),  # Changing Rooms
            FacilityAmenity(facility_id=facilities[1].id, amenity_id=amenities[9].id),  # Water Dispenser
            
            # Pro Tennis Academy amenities
            FacilityAmenity(facility_id=facilities[2].id, amenity_id=amenities[0].id),  # Parking
            FacilityAmenity(facility_id=facilities[2].id, amenity_id=amenities[1].id),  # Shower
            FacilityAmenity(facility_id=facilities[2].id, amenity_id=amenities[2].id),  # Equipment Rental
            FacilityAmenity(facility_id=facilities[2].id, amenity_id=amenities[4].id),  # WiFi
            FacilityAmenity(facility_id=facilities[2].id, amenity_id=amenities[5].id),  # Air Conditioning
            FacilityAmenity(facility_id=facilities[2].id, amenity_id=amenities[6].id),  # Lighting
            FacilityAmenity(facility_id=facilities[2].id, amenity_id=amenities[7].id),  # Changing Rooms
            FacilityAmenity(facility_id=facilities[2].id, amenity_id=amenities[8].id),  # First Aid
            FacilityAmenity(facility_id=facilities[2].id, amenity_id=amenities[9].id),  # Water Dispenser
        ]
        
        for facility_amenity in facility_amenities:
            db.add(facility_amenity)
        
        db.commit()
        
        print("✅ Database seeded successfully!")
        print("\n📋 Sample Data Created:")
        print(f"👤 Users: {db.query(User).count()}")
        print(f"🏟️  Facilities: {db.query(Facility).count()}")
        print(f"🏸 Courts: {db.query(Court).count()}")
        print(f"🏷️  Amenities: {db.query(Amenity).count()}")
        
        print("\n🔑 Sample Login Credentials:")
        print("Admin: admin@quickcourt.com / admin123")
        print("Facility Owner: owner@quickcourt.com / owner123")
        print("User: user@quickcourt.com / user123")
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
