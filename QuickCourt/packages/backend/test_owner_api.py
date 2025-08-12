#!/usr/bin/env python3
"""
Test script for QuickCourt Facility Owner API endpoints
This script tests all the facility owner functionality
"""

import requests
import json
import sys
from datetime import datetime, timedelta

# Configuration
BASE_URL = "http://localhost:5000/api/v1"
OWNER_EMAIL = "john.smith@quickcourt.com"
OWNER_PASSWORD = "password123"

class OwnerAPITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.auth_token = None
        self.test_facility_id = None
        self.test_court_id = None
        
    def login(self):
        """Login and get JWT token"""
        print("🔐 Logging in...")
        
        login_data = {
            "email": OWNER_EMAIL,
            "password": OWNER_PASSWORD
        }
        
        response = requests.post(f"{self.base_url}/auth/login", json=login_data)
        
        if response.status_code == 200:
            data = response.json()
            self.auth_token = data.get('access_token')
            print(f"✅ Login successful! Token: {self.auth_token[:20]}...")
            return True
        else:
            print(f"❌ Login failed: {response.status_code} - {response.text}")
            return False
    
    def get_headers(self):
        """Get headers with auth token"""
        return {
            "Authorization": f"Bearer {self.auth_token}",
            "Content-Type": "application/json"
        }
    
    def test_dashboard(self):
        """Test dashboard endpoint"""
        print("\n📊 Testing Dashboard API...")
        
        response = requests.get(f"{self.base_url}/owner/dashboard", headers=self.get_headers())
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Dashboard API successful!")
            print(f"   • Total bookings: {data['data']['kpis']['total_bookings']}")
            print(f"   • Active courts: {data['data']['kpis']['active_courts']}")
            print(f"   • Earnings: ${data['data']['kpis']['earnings_simulated']}")
            return True
        else:
            print(f"❌ Dashboard API failed: {response.status_code} - {response.text}")
            return False
    
    def test_create_facility(self):
        """Test facility creation"""
        print("\n🏟️ Testing Facility Creation...")
        
        facility_data = {
            "name": "Test Sports Center",
            "description": "A test facility for API testing",
            "location": "789 Test Street, Test City",
            "short_location": "Test City",
            "contact_phone": "+1-555-9999",
            "contact_email": "test@testfacility.com",
            "open_hours": "8:00 AM - 8:00 PM",
            "sports_supported": ["Basketball", "Tennis"],
            "amenities": ["Parking", "WiFi"]
        }
        
        response = requests.post(
            f"{self.base_url}/owner/facilities", 
            json=facility_data, 
            headers=self.get_headers()
        )
        
        if response.status_code == 201:
            data = response.json()
            self.test_facility_id = data['data']['id']
            print(f"✅ Facility created successfully! ID: {self.test_facility_id}")
            return True
        else:
            print(f"❌ Facility creation failed: {response.status_code} - {response.text}")
            return False
    
    def test_get_facilities(self):
        """Test getting facilities list"""
        print("\n📋 Testing Get Facilities...")
        
        response = requests.get(f"{self.base_url}/owner/facilities", headers=self.get_headers())
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Get facilities successful! Found {len(data['data'])} facilities")
            for facility in data['data']:
                print(f"   • {facility['name']} - {facility['status']}")
            return True
        else:
            print(f"❌ Get facilities failed: {response.status_code} - {response.text}")
            return False
    
    def test_update_facility(self):
        """Test facility update"""
        if not self.test_facility_id:
            print("❌ No facility ID available for update test")
            return False
            
        print("\n✏️ Testing Facility Update...")
        
        update_data = {
            "name": "Updated Test Sports Center",
            "description": "Updated description for testing"
        }
        
        response = requests.patch(
            f"{self.base_url}/owner/facilities/{self.test_facility_id}", 
            json=update_data, 
            headers=self.get_headers()
        )
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Facility updated successfully!")
            print(f"   • New name: {data['data']['name']}")
            return True
        else:
            print(f"❌ Facility update failed: {response.status_code} - {response.text}")
            return False
    
    def test_create_court(self):
        """Test court creation"""
        if not self.test_facility_id:
            print("❌ No facility ID available for court creation test")
            return False
            
        print("\n🏀 Testing Court Creation...")
        
        court_data = {
            "court_name": "Test Basketball Court",
            "sport_type": "Basketball",
            "price_per_hour": 50.00,
            "description": "A test basketball court",
            "court_number": "TBC1"
        }
        
        response = requests.post(
            f"{self.base_url}/owner/facilities/{self.test_facility_id}/courts", 
            json=court_data, 
            headers=self.get_headers()
        )
        
        if response.status_code == 201:
            data = response.json()
            self.test_court_id = data['data']['id']
            print(f"✅ Court created successfully! ID: {self.test_court_id}")
            return True
        else:
            print(f"❌ Court creation failed: {response.status_code} - {response.text}")
            return False
    
    def test_update_court(self):
        """Test court update"""
        if not self.test_court_id:
            print("❌ No court ID available for update test")
            return False
            
        print("\n✏️ Testing Court Update...")
        
        update_data = {
            "price_per_hour": 55.00,
            "description": "Updated court description"
        }
        
        response = requests.patch(
            f"{self.base_url}/owner/courts/{self.test_court_id}", 
            json=update_data, 
            headers=self.get_headers()
        )
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Court updated successfully!")
            print(f"   • New price: ${data['data']['price_per_hour']}")
            return True
        else:
            print(f"❌ Court update failed: {response.status_code} - {response.text}")
            return False
    
    def test_set_availability(self):
        """Test setting court availability"""
        if not self.test_court_id:
            print("❌ No court ID available for availability test")
            return False
            
        print("\n⏰ Testing Availability Setting...")
        
        availability_data = {
            "time_slots": [
                {
                    "day_of_week": 1,  # Monday
                    "start_time": "09:00",
                    "end_time": "17:00",
                    "is_available": True
                },
                {
                    "day_of_week": 2,  # Tuesday
                    "start_time": "09:00",
                    "end_time": "17:00",
                    "is_available": True
                }
            ],
            "effective_date": datetime.now().date().isoformat(),
            "notes": "Test availability schedule"
        }
        
        response = requests.post(
            f"{self.base_url}/owner/courts/{self.test_court_id}/availability", 
            json=availability_data, 
            headers=self.get_headers()
        )
        
        if response.status_code == 201:
            print("✅ Availability set successfully!")
            return True
        else:
            print(f"❌ Availability setting failed: {response.status_code} - {response.text}")
            return False
    
    def test_block_time_slot(self):
        """Test blocking time slots"""
        if not self.test_court_id:
            print("❌ No court ID available for time slot blocking test")
            return False
            
        print("\n🚫 Testing Time Slot Blocking...")
        
        block_data = {
            "start_datetime": (datetime.now() + timedelta(days=1)).isoformat(),
            "end_datetime": (datetime.now() + timedelta(days=1, hours=2)).isoformat(),
            "reason": "Test maintenance",
            "is_maintenance": True,
            "notes": "Testing time slot blocking functionality"
        }
        
        response = requests.post(
            f"{self.base_url}/owner/courts/{self.test_court_id}/block", 
            json=block_data, 
            headers=self.get_headers()
        )
        
        if response.status_code == 201:
            print("✅ Time slot blocked successfully!")
            return True
        else:
            print(f"❌ Time slot blocking failed: {response.status_code} - {response.text}")
            return False
    
    def test_get_bookings(self):
        """Test getting bookings"""
        print("\n📅 Testing Get Bookings...")
        
        # Test upcoming bookings
        response = requests.get(
            f"{self.base_url}/owner/bookings/upcoming", 
            headers=self.get_headers()
        )
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Get upcoming bookings successful! Found {len(data['data']['bookings'])} bookings")
            return True
        else:
            print(f"❌ Get upcoming bookings failed: {response.status_code} - {response.text}")
            return False
    
    def test_get_profile(self):
        """Test getting owner profile"""
        print("\n👤 Testing Get Profile...")
        
        response = requests.get(f"{self.base_url}/owner/profile", headers=self.get_headers())
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Get profile successful!")
            print(f"   • Name: {data['data']['full_name']}")
            print(f"   • Email: {data['data']['email']}")
            print(f"   • Role: {data['data']['role']}")
            return True
        else:
            print(f"❌ Get profile failed: {response.status_code} - {response.text}")
            return False
    
    def test_update_profile(self):
        """Test updating owner profile"""
        print("\n✏️ Testing Profile Update...")
        
        update_data = {
            "full_name": "John Smith Updated"
        }
        
        response = requests.patch(
            f"{self.base_url}/owner/profile", 
            json=update_data, 
            headers=self.get_headers()
        )
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Profile updated successfully!")
            print(f"   • New name: {data['data']['full_name']}")
            return True
        else:
            print(f"❌ Profile update failed: {response.status_code} - {response.text}")
            return False
    
    def cleanup(self):
        """Clean up test data"""
        print("\n🧹 Cleaning up test data...")
        
        if self.test_court_id:
            response = requests.delete(
                f"{self.base_url}/owner/courts/{self.test_court_id}", 
                headers=self.get_headers()
            )
            if response.status_code == 200:
                print("✅ Test court deleted")
            else:
                print(f"❌ Failed to delete test court: {response.status_code}")
        
        if self.test_facility_id:
            response = requests.delete(
                f"{self.base_url}/owner/facilities/{self.test_facility_id}", 
                headers=self.get_headers()
            )
            if response.status_code == 200:
                print("✅ Test facility deleted")
            else:
                print(f"❌ Failed to delete test facility: {response.status_code}")
    
    def run_all_tests(self):
        """Run all tests"""
        print("🚀 Starting QuickCourt Facility Owner API Tests")
        print("=" * 50)
        
        # Login first
        if not self.login():
            print("❌ Cannot proceed without authentication")
            return
        
        # Run all tests
        tests = [
            ("Dashboard", self.test_dashboard),
            ("Create Facility", self.test_create_facility),
            ("Get Facilities", self.test_get_facilities),
            ("Update Facility", self.test_update_facility),
            ("Create Court", self.test_create_court),
            ("Update Court", self.test_update_court),
            ("Set Availability", self.test_set_availability),
            ("Block Time Slot", self.test_block_time_slot),
            ("Get Bookings", self.test_get_bookings),
            ("Get Profile", self.test_get_profile),
            ("Update Profile", self.test_update_profile)
        ]
        
        passed = 0
        total = len(tests)
        
        for test_name, test_func in tests:
            try:
                if test_func():
                    passed += 1
                else:
                    print(f"⚠️ Test '{test_name}' failed")
            except Exception as e:
                print(f"❌ Test '{test_name}' crashed: {str(e)}")
        
        # Cleanup
        self.cleanup()
        
        # Summary
        print("\n" + "=" * 50)
        print(f"🎯 Test Results: {passed}/{total} tests passed")
        
        if passed == total:
            print("🎉 All tests passed! Facility Owner API is working correctly.")
        else:
            print("⚠️ Some tests failed. Please check the implementation.")
        
        return passed == total

def main():
    """Main function"""
    if len(sys.argv) > 1 and sys.argv[1] == "--help":
        print("QuickCourt Facility Owner API Tester")
        print("Usage: python test_owner_api.py")
        print("\nThis script tests all facility owner API endpoints.")
        print("Make sure the backend server is running on localhost:5000")
        print("and the database is seeded with demo data.")
        return
    
    tester = OwnerAPITester()
    success = tester.run_all_tests()
    
    if not success:
        sys.exit(1)

if __name__ == "__main__":
    main()
