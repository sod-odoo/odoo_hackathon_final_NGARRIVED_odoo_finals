#!/usr/bin/env python3
"""
Simple API test script for QuickCourt Backend
Tests basic functionality without authentication
"""

import requests
import json
import sys

BASE_URL = "http://localhost:5000/api/v1"

def test_health_check():
    """Test health check endpoint"""
    print("🔍 Testing health check...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        if response.status_code == 200:
            print("✅ Health check passed")
            return True
        else:
            print(f"❌ Health check failed: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to server. Is it running?")
        return False

def test_home_endpoints():
    """Test home page endpoints"""
    print("\n🏠 Testing home endpoints...")
    
    # Test home data
    try:
        response = requests.get(f"{BASE_URL}/home/data")
        if response.status_code == 200:
            data = response.json()
            print("✅ Home data endpoint working")
            print(f"   - Popular venues: {len(data.get('data', {}).get('popular_venues', []))}")
            print(f"   - Popular sports: {len(data.get('data', {}).get('popular_sports', []))}")
        else:
            print(f"❌ Home data failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Home data error: {e}")
    
    # Test popular venues
    try:
        response = requests.get(f"{BASE_URL}/home/popular-venues")
        if response.status_code == 200:
            print("✅ Popular venues endpoint working")
        else:
            print(f"❌ Popular venues failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Popular venues error: {e}")
    
    # Test popular sports
    try:
        response = requests.get(f"{BASE_URL}/home/popular-sports")
        if response.status_code == 200:
            print("✅ Popular sports endpoint working")
        else:
            print(f"❌ Popular sports failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Popular sports error: {e}")

def test_venue_endpoints():
    """Test venue endpoints"""
    print("\n🏟️ Testing venue endpoints...")
    
    # Test venue search
    try:
        response = requests.get(f"{BASE_URL}/venues/")
        if response.status_code == 200:
            data = response.json()
            venues = data.get('data', {}).get('venues', [])
            print(f"✅ Venue search working - found {len(venues)} venues")
            
            if venues:
                # Test venue details
                venue_id = venues[0]['id']
                response = requests.get(f"{BASE_URL}/venues/{venue_id}")
                if response.status_code == 200:
                    print("✅ Venue details endpoint working")
                else:
                    print(f"❌ Venue details failed: {response.status_code}")
        else:
            print(f"❌ Venue search failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Venue endpoints error: {e}")

def test_auth_endpoints():
    """Test authentication endpoints (without actual auth)"""
    print("\n🔐 Testing auth endpoints...")
    
    # Test registration endpoint structure
    try:
        response = requests.post(f"{BASE_URL}/auth/register", 
                               json={"test": "data"})
        # Should fail with validation error, but endpoint should be reachable
        if response.status_code in [400, 422]:
            print("✅ Registration endpoint reachable (validation working)")
        else:
            print(f"⚠️ Registration endpoint returned: {response.status_code}")
    except Exception as e:
        print(f"❌ Registration endpoint error: {e}")
    
    # Test login endpoint structure
    try:
        response = requests.post(f"{BASE_URL}/auth/login", 
                               json={"test": "data"})
        # Should fail with validation error, but endpoint should be reachable
        if response.status_code in [400, 422]:
            print("✅ Login endpoint reachable (validation working)")
        else:
            print(f"⚠️ Login endpoint returned: {response.status_code}")
    except Exception as e:
        print(f"❌ Login endpoint error: {e}")

def main():
    """Main test function"""
    print("🧪 QuickCourt Backend API Test Suite")
    print("=" * 50)
    
    # Test basic connectivity
    if not test_health_check():
        print("\n❌ Server is not running. Please start the backend first:")
        print("   python start_dev.py")
        sys.exit(1)
    
    # Test endpoints
    test_home_endpoints()
    test_venue_endpoints()
    test_auth_endpoints()
    
    print("\n" + "=" * 50)
    print("✅ Basic API tests completed!")
    print("\n💡 To test authenticated endpoints:")
    print("   1. Register a user: POST /api/v1/auth/register")
    print("   2. Login: POST /api/v1/auth/login")
    print("   3. Use the JWT token in Authorization header")
    print("\n📚 Full API documentation available in BACKEND_README.md")

if __name__ == '__main__':
    main()
