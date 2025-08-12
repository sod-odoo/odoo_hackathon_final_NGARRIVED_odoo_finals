import requests
import json

BASE_URL = "http://localhost:5000/api"

def test_health():
    """Test if the server is running"""
    try:
        response = requests.get(f"{BASE_URL}/auth/register")
        print("✅ Server is running")
        return True
    except requests.exceptions.ConnectionError:
        print("❌ Server is not running. Please start the Flask app first.")
        return False

def test_registration():
    """Test user registration"""
    data = {
        "email": "test@example.com",
        "password": "test123",
        "full_name": "Test User",
        "role": "user"
    }
    
    response = requests.post(f"{BASE_URL}/auth/register", json=data)
    if response.status_code == 201:
        print("✅ User registration successful")
        return True
    else:
        print(f"❌ User registration failed: {response.status_code} - {response.text}")
        return False

def test_login():
    """Test user login"""
    data = {
        "email": "test@example.com",
        "password": "test123"
    }
    
    response = requests.post(f"{BASE_URL}/auth/login", json=data)
    if response.status_code == 200:
        result = response.json()
        token = result.get('token')
        print("✅ User login successful")
        print(f"   Token: {token[:20]}...")
        return token
    else:
        print(f"❌ User login failed: {response.status_code} - {response.text}")
        return None

def test_facilities():
    """Test getting facilities"""
    response = requests.get(f"{BASE_URL}/facilities")
    if response.status_code == 200:
        result = response.json()
        print(f"✅ Facilities retrieved: {len(result.get('facilities', []))} facilities")
        return True
    else:
        print(f"❌ Facilities retrieval failed: {response.status_code} - {response.text}")
        return False

def test_admin_login():
    """Test admin login"""
    data = {
        "email": "admin@quickcourt.com",
        "password": "admin123"
    }
    
    response = requests.post(f"{BASE_URL}/auth/login", json=data)
    if response.status_code == 200:
        result = response.json()
        token = result.get('token')
        print("✅ Admin login successful")
        print(f"   Token: {token[:20]}...")
        return token
    else:
        print(f"❌ Admin login failed: {response.status_code} - {response.text}")
        return None

def test_admin_dashboard(admin_token):
    """Test admin dashboard access"""
    headers = {"Authorization": f"Bearer {admin_token}"}
    response = requests.get(f"{BASE_URL}/admin/dashboard", headers=headers)
    
    if response.status_code == 200:
        result = response.json()
        print("✅ Admin dashboard access successful")
        print(f"   Total users: {result.get('total_users')}")
        print(f"   Total owners: {result.get('total_owners')}")
        print(f"   Total bookings: {result.get('total_bookings')}")
        print(f"   Total courts: {result.get('total_courts')}")
        return True
    else:
        print(f"❌ Admin dashboard access failed: {response.status_code} - {response.text}")
        return False

def main():
    print("🚀 Testing QuickCourt Backend API")
    print("=" * 40)
    
    # Test server health
    if not test_health():
        return
    
    print("\n📝 Testing User Operations:")
    # Test user registration
    test_registration()
    
    # Test user login
    user_token = test_login()
    
    # Test facilities endpoint
    test_facilities()
    
    print("\n👑 Testing Admin Operations:")
    # Test admin login
    admin_token = test_admin_login()
    
    if admin_token:
        # Test admin dashboard
        test_admin_dashboard(admin_token)
    
    print("\n✨ API Testing Complete!")

if __name__ == "__main__":
    main()
