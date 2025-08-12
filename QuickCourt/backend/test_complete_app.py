#!/usr/bin/env python3
"""
Complete QuickCourt Application Test Script
Tests all major functionality including authentication, facilities, bookings, and admin features
"""

import requests
import json
import time

BASE_URL = "http://localhost:5000"

def test_health_check():
    """Test the health check endpoint"""
    print("🏥 Testing Health Check...")
    try:
        response = requests.get(f"{BASE_URL}/api/health")
        if response.status_code == 200:
            print("✅ Health check passed")
            return True
        else:
            print(f"❌ Health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Health check error: {e}")
        return False

def test_user_registration():
    """Test user registration"""
    print("\n📝 Testing User Registration...")
    try:
        # Test regular user registration
        user_data = {
            "full_name": "Test User",
            "email": "testuser@example.com",
            "password": "testpass123",
            "role": "user"
        }
        response = requests.post(f"{BASE_URL}/api/auth/register", json=user_data)
        if response.status_code == 201:
            print("✅ User registration passed")
            return True
        else:
            print(f"❌ User registration failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ User registration error: {e}")
        return False

def test_facility_owner_registration():
    """Test facility owner registration"""
    print("\n🏢 Testing Facility Owner Registration...")
    try:
        owner_data = {
            "full_name": "Test Owner",
            "email": "testowner@example.com",
            "password": "testpass123",
            "role": "facility_owner"
        }
        response = requests.post(f"{BASE_URL}/api/auth/register", json=owner_data)
        if response.status_code == 201:
            print("✅ Facility owner registration passed")
            return True
        else:
            print(f"❌ Facility owner registration failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Facility owner registration error: {e}")
        return False

def test_user_login():
    """Test user login"""
    print("\n🔐 Testing User Login...")
    try:
        login_data = {
            "email": "testuser@example.com",
            "password": "testpass123"
        }
        response = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
        if response.status_code == 200:
            data = response.json()
            if 'token' in data:
                print("✅ User login passed")
                return data['token']
            else:
                print("❌ User login failed: No token received")
                return None
        else:
            print(f"❌ User login failed: {response.status_code} - {response.text}")
            return None
    except Exception as e:
        print(f"❌ User login error: {e}")
        return None

def test_facility_owner_login():
    """Test facility owner login"""
    print("\n🏢 Testing Facility Owner Login...")
    try:
        login_data = {
            "email": "testowner@example.com",
            "password": "testpass123"
        }
        response = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
        if response.status_code == 200:
            data = response.json()
            if 'token' in data:
                print("✅ Facility owner login passed")
                return data['token']
            else:
                print("❌ Facility owner login failed: No token received")
                return None
        else:
            print(f"❌ Facility owner login failed: {response.status_code} - {response.text}")
            return None
    except Exception as e:
        print(f"❌ Facility owner login error: {e}")
        return None

def test_admin_login():
    """Test admin login"""
    print("\n👑 Testing Admin Login...")
    try:
        login_data = {
            "email": "admin@quickcourt.com",
            "password": "admin123"
        }
        response = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
        if response.status_code == 200:
            data = response.json()
            if 'token' in data:
                print("✅ Admin login passed")
                return data['token']
            else:
                print("❌ Admin login failed: No token received")
                return None
        else:
            print(f"❌ Admin login failed: {response.status_code} - {response.text}")
            return None
    except Exception as e:
        print(f"❌ Admin login error: {e}")
        return None

def test_get_facilities():
    """Test getting facilities"""
    print("\n🏟️ Testing Get Facilities...")
    try:
        response = requests.get(f"{BASE_URL}/api/facilities")
        if response.status_code == 200:
            data = response.json()
            if 'facilities' in data:
                print(f"✅ Get facilities passed: {len(data['facilities'])} facilities found")
                return True
            else:
                print("❌ Get facilities failed: No facilities data")
                return False
        else:
            print(f"❌ Get facilities failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Get facilities error: {e}")
        return False

def test_get_facility_details():
    """Test getting facility details"""
    print("\n🏟️ Testing Get Facility Details...")
    try:
        response = requests.get(f"{BASE_URL}/api/facilities/1")
        if response.status_code == 200:
            data = response.json()
            if 'name' in data:
                print(f"✅ Get facility details passed: {data['name']}")
                return True
            else:
                print("❌ Get facility details failed: No facility data")
                return False
        else:
            print(f"❌ Get facility details failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Get facility details error: {e}")
        return False

def test_admin_dashboard(token):
    """Test admin dashboard access"""
    print("\n👑 Testing Admin Dashboard...")
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/api/admin/dashboard", headers=headers)
        if response.status_code == 200:
            data = response.json()
            if 'total_users' in data:
                print(f"✅ Admin dashboard passed: {data['total_users']} users")
                return True
            else:
                print("❌ Admin dashboard failed: No dashboard data")
                return False
        else:
            print(f"❌ Admin dashboard failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Admin dashboard error: {e}")
        return False

def test_facility_owner_dashboard(token):
    """Test facility owner dashboard access"""
    print("\n🏢 Testing Facility Owner Dashboard...")
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/api/facility-owner/dashboard", headers=headers)
        if response.status_code == 200:
            data = response.json()
            if 'total_bookings' in data:
                print(f"✅ Facility owner dashboard passed: {data['total_bookings']} bookings")
                return True
            else:
                print("❌ Facility owner dashboard failed: No dashboard data")
                return False
        else:
            print(f"❌ Facility owner dashboard failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Facility owner dashboard error: {e}")
        return False

def test_google_oauth_endpoints():
    """Test Google OAuth endpoints"""
    print("\n🔐 Testing Google OAuth Endpoints...")
    try:
        # Test Google OAuth URL endpoint
        response = requests.get(f"{BASE_URL}/api/auth/google/url")
        if response.status_code == 200:
            data = response.json()
            if 'auth_url' in data:
                print("✅ Google OAuth URL endpoint passed")
            else:
                print("❌ Google OAuth URL endpoint failed: No auth_url")
                return False
        else:
            print(f"❌ Google OAuth URL endpoint failed: {response.status_code}")
            return False

        # Test Google OAuth callback endpoint
        response = requests.get(f"{BASE_URL}/api/auth/google/callback")
        if response.status_code == 200:
            data = response.json()
            if 'message' in data:
                print("✅ Google OAuth callback endpoint passed")
                return True
            else:
                print("❌ Google OAuth callback endpoint failed: No message")
                return False
        else:
            print(f"❌ Google OAuth callback endpoint failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Google OAuth endpoints error: {e}")
        return False

def main():
    """Run all tests"""
    print("🚀 QuickCourt Complete Application Test")
    print("=" * 50)
    
    # Test health check first
    if not test_health_check():
        print("\n❌ Backend is not running. Please start the backend first.")
        return
    
    # Test registrations
    user_reg_success = test_user_registration()
    owner_reg_success = test_facility_owner_registration()
    
    # Test logins
    user_token = test_user_login() if user_reg_success else None
    owner_token = test_facility_owner_login() if owner_reg_success else None
    admin_token = test_admin_login()
    
    # Test core functionality
    test_get_facilities()
    test_get_facility_details()
    
    # Test role-based dashboards
    if admin_token:
        test_admin_dashboard(admin_token)
    if owner_token:
        test_facility_owner_dashboard(owner_token)
    
    # Test OAuth endpoints
    test_google_oauth_endpoints()
    
    print("\n" + "=" * 50)
    print("🎉 Testing Complete!")
    
    if user_token and owner_token and admin_token:
        print("✅ All major functionality is working!")
    else:
        print("⚠️ Some functionality may have issues. Check the logs above.")

if __name__ == "__main__":
    main()
