// Simple test script to verify admin API endpoints
const API_BASE_URL = 'http://localhost:5000/api/v1';

async function testAdminAPI() {
  console.log('Testing Admin API endpoints...\n');

  try {
    // Test 1: Admin Login
    console.log('1. Testing Admin Login...');
    const loginResponse = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'admin@quickcourt.com',
        password: 'admin123'
      })
    });

    if (loginResponse.ok) {
      const loginData = await loginResponse.json();
      console.log('✅ Admin login successful');
      console.log('   User role:', loginData.user.role);
      console.log('   Access token received');
      
      const token = loginData.access_token;
      
      // Test 2: Get Admin Dashboard
      console.log('\n2. Testing Admin Dashboard...');
      const dashboardResponse = await fetch(`${API_BASE_URL}/admin/dashboard`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });

      if (dashboardResponse.ok) {
        const dashboardData = await dashboardResponse.json();
        console.log('✅ Admin dashboard accessible');
        console.log('   Total users:', dashboardData.stats.total_users);
        console.log('   Total facilities:', dashboardData.stats.total_facilities);
        console.log('   Pending facilities:', dashboardData.stats.pending_facilities);
      } else {
        console.log('❌ Admin dashboard failed:', dashboardResponse.status);
      }

      // Test 3: Get Pending Facilities
      console.log('\n3. Testing Pending Facilities...');
      const facilitiesResponse = await fetch(`${API_BASE_URL}/admin/facilities/pending`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });

      if (facilitiesResponse.ok) {
        const facilitiesData = await facilitiesResponse.json();
        console.log('✅ Pending facilities accessible');
        console.log('   Facilities found:', facilitiesData.facilities.length);
      } else {
        console.log('❌ Pending facilities failed:', facilitiesResponse.status);
      }

      // Test 4: Get Users
      console.log('\n4. Testing User Management...');
      const usersResponse = await fetch(`${API_BASE_URL}/admin/users`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });

      if (usersResponse.ok) {
        const usersData = await usersResponse.json();
        console.log('✅ User management accessible');
        console.log('   Users found:', usersData.users.length);
      } else {
        console.log('❌ User management failed:', usersResponse.status);
      }

    } else {
      console.log('❌ Admin login failed:', loginResponse.status);
      const errorData = await loginResponse.json().catch(() => ({}));
      console.log('   Error:', errorData.error);
    }

  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
  }
}

// Run the test
testAdminAPI();
