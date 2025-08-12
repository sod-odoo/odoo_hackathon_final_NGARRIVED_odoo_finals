#!/usr/bin/env python3
import requests

# Test JWT authentication
base_url = "http://localhost:5000/api/v1"

# Login
login_data = {"email": "admin@quickcourt.com", "password": "admin123"}
response = requests.post(f"{base_url}/auth/login", json=login_data)
print(f"Login status: {response.status_code}")

if response.status_code == 200:
    token = response.json().get('access_token')
    print("✅ Login successful")
    
    # Test dashboard with token
    headers = {"Authorization": f"Bearer {token}"}
    dashboard_response = requests.get(f"{base_url}/admin/dashboard", headers=headers)
    print(f"Dashboard status: {dashboard_response.status_code}")
    
    if dashboard_response.status_code == 200:
        print("✅ Dashboard access successful!")
        data = dashboard_response.json()
        print(f"Total users: {data.get('stats', {}).get('total_users', 0)}")
    else:
        print(f"❌ Dashboard failed: {dashboard_response.text}")
else:
    print(f"❌ Login failed: {response.text}")
