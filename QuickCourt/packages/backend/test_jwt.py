#!/usr/bin/env python3
import requests
import json

# Test the authentication endpoints
base_url = "http://localhost:5000/api/v1"

def test_auth():
    print("Testing authentication endpoints...")
    
    # Test 1: Debug users endpoint (should work without auth)
    try:
        response = requests.get(f"{base_url}/auth/debug/users")
        print(f"Debug users: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Found {data.get('total_users', 0)} users")
    except Exception as e:
        print(f"Debug users error: {e}")
    
    # Test 2: Try to login with a test user
    login_data = {
        "email": "john@example.com",
        "password": "TestPass123"
    }
    
    try:
        response = requests.post(f"{base_url}/auth/login", json=login_data)
        print(f"Login: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            token = data.get('access_token')
            print(f"Login successful, got token: {token[:20]}..." if token else "No token")
            
            # Test 3: Use token to access protected endpoint
            if token:
                headers = {"Authorization": f"Bearer {token}"}
                response = requests.get(f"{base_url}/profile/", headers=headers)
                print(f"Profile with token: {response.status_code}")
                
                if response.status_code == 200:
                    print("✅ JWT token validation working!")
                else:
                    print(f"❌ Profile endpoint failed: {response.text}")
        else:
            print(f"Login failed: {response.text}")
            
    except Exception as e:
        print(f"Login test error: {e}")

if __name__ == "__main__":
    test_auth()
