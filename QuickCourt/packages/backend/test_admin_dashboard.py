#!/usr/bin/env python3
"""
Test script for admin dashboard endpoint
"""

import requests
import json

def test_admin_dashboard():
    base_url = "http://localhost:5000/api/v1"
    
    # Step 1: Login as admin
    print("🔐 Logging in as admin...")
    login_data = {
        "email": "admin@quickcourt.com",
        "password": "admin123"
    }
    
    try:
        login_response = requests.post(f"{base_url}/auth/login", json=login_data)
        print(f"Login status: {login_response.status_code}")
        
        if login_response.status_code == 200:
            login_result = login_response.json()
            token = login_result.get('access_token')
            print(f"✅ Login successful, token received: {token[:20]}...")
            
            # Step 2: Test admin dashboard
            print("\n📊 Testing admin dashboard...")
            headers = {
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json"
            }
            
            dashboard_response = requests.get(f"{base_url}/admin/dashboard", headers=headers)
            print(f"Dashboard status: {dashboard_response.status_code}")
            
            if dashboard_response.status_code == 200:
                dashboard_data = dashboard_response.json()
                print("✅ Dashboard data received successfully!")
                print(f"Stats: {json.dumps(dashboard_data.get('stats', {}), indent=2)}")
                print(f"Pending facilities: {len(dashboard_data.get('pending_facilities', []))}")
            else:
                print(f"❌ Dashboard failed: {dashboard_response.text}")
                
        else:
            print(f"❌ Login failed: {login_response.text}")
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Request failed: {e}")
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_admin_dashboard()
