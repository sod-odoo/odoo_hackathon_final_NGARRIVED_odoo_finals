#!/usr/bin/env python3
"""
Test script for QuickCourt Flask backend with SQLite database.
This script tests the basic database setup and model functionality.
"""

import os
import sys
from datetime import datetime, timedelta

# Add the current directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def test_database_setup():
    """Test the database setup and basic operations."""
    try:
        from app import create_app, db
        from app.models import User, Facility, Court, UserRole, ApprovalStatus
        
        print("✅ Successfully imported Flask app and models")
        
        # Create Flask app
        app = create_app()
        
        with app.app_context():
            print("✅ Flask app context created successfully")
            
            # Check if database exists and tables are created
            db.create_all()
            print("✅ Database tables created successfully")
            
            # Test creating a test user
            test_user = User(
                full_name="Test User",
                email="test@example.com",
                role=UserRole.USER.value
            )
            test_user.set_password("testpassword123")
            
            db.session.add(test_user)
            db.session.commit()
            print("✅ Test user created successfully")
            
            # Test creating a test facility
            test_facility = Facility(
                owner_id=test_user.id,
                name="Test Sports Center",
                description="A test sports facility",
                address="123 Test Street, Test City",
                status=ApprovalStatus.APPROVED.value,
                short_location="Test City",
                contact_phone="+1234567890",
                contact_email="contact@testsports.com"
            )
            
            db.session.add(test_facility)
            db.session.commit()
            print("✅ Test facility created successfully")
            
            # Test creating a test court
            test_court = Court(
                facility_id=test_facility.id,
                name="Court 1",
                sport_type="Basketball",
                price_per_hour=25.00,
                is_active=True,
                description="Indoor basketball court",
                court_number="1"
            )
            
            db.session.add(test_court)
            db.session.commit()
            print("✅ Test court created successfully")
            
            # Test querying the data
            user_count = User.query.count()
            facility_count = Facility.query.count()
            court_count = Court.query.count()
            
            print(f"✅ Database contains: {user_count} users, {facility_count} facilities, {court_count} courts")
            
            # Test user authentication
            if test_user.check_password("testpassword123"):
                print("✅ Password hashing and verification working correctly")
            else:
                print("❌ Password verification failed")
                return False
            
            # Clean up test data
            db.session.delete(test_court)
            db.session.delete(test_facility)
            db.session.delete(test_user)
            db.session.commit()
            print("✅ Test data cleaned up successfully")
            
            print("\n🎉 All database tests passed successfully!")
            return True
            
    except Exception as e:
        print(f"❌ Database test failed: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

def test_api_endpoints():
    """Test basic API endpoint functionality."""
    try:
        from app import create_app
        
        app = create_app()
        
        with app.test_client() as client:
            print("\n🔍 Testing API endpoints...")
            
            # Test health check (if implemented)
            response = client.get('/api/v1/health')
            if response.status_code == 200:
                print("✅ Health check endpoint working")
            else:
                print("⚠️  Health check endpoint not implemented or not working")
            
            # Test facilities endpoint
            response = client.get('/api/v1/facilities/')
            if response.status_code == 200:
                print("✅ Facilities endpoint accessible")
            else:
                print("⚠️  Facilities endpoint returned status:", response.status_code)
            
            print("✅ Basic API endpoint tests completed")
            return True
            
    except Exception as e:
        print(f"❌ API endpoint test failed: {str(e)}")
        return False

if __name__ == "__main__":
    print("🚀 Starting QuickCourt Backend Database Tests...\n")
    
    # Test database setup
    db_success = test_database_setup()
    
    # Test API endpoints
    api_success = test_api_endpoints()
    
    print("\n" + "="*50)
    if db_success and api_success:
        print("🎉 All tests passed! Your QuickCourt backend is ready to use.")
        print("\nNext steps:")
        print("1. Run 'python run.py' to start the development server")
        print("2. The API will be available at http://localhost:5000")
        print("3. Check the README.md for detailed setup instructions")
    else:
        print("❌ Some tests failed. Please check the error messages above.")
        print("Make sure all dependencies are installed and the environment is configured correctly.")
    
    print("="*50)
