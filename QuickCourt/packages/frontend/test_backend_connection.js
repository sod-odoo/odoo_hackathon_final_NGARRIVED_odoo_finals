// Simple test script to verify backend connectivity
const API_BASE_URL = 'http://localhost:5000/api/v1';

async function testBackendConnection() {
  console.log('🔍 Testing Backend Connection...\n');

  try {
    // Test 1: Basic connectivity
    console.log('1️⃣ Testing basic connectivity...');
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'admin@quickcourt.com',
        password: 'admin123'
      })
    });

    console.log(`   Response status: ${response.status}`);
    console.log(`   Response ok: ${response.ok}`);

    if (response.ok) {
      const data = await response.json();
      console.log('✅ Login successful!');
      console.log(`   User role: ${data.user.role}`);
      console.log(`   Access token: ${data.access_token ? 'Received' : 'Missing'}`);
      console.log(`   Refresh token: ${data.refresh_token ? 'Received' : 'Missing'}`);

      // Test 2: Admin dashboard access
      console.log('\n2️⃣ Testing admin dashboard access...');
      const dashboardResponse = await fetch(`${API_BASE_URL}/admin/dashboard`, {
        headers: {
          'Authorization': `Bearer ${data.access_token}`,
          'Content-Type': 'application/json',
        }
      });

      console.log(`   Dashboard response status: ${dashboardResponse.status}`);
      
      if (dashboardResponse.ok) {
        const dashboardData = await dashboardResponse.json();
        console.log('✅ Dashboard accessible!');
        console.log(`   Total users: ${dashboardData.stats.total_users}`);
        console.log(`   Total facilities: ${dashboardData.stats.total_facilities}`);
        console.log(`   Pending facilities: ${dashboardData.stats.pending_facilities}`);
      } else {
        console.log('❌ Dashboard access failed');
        const errorData = await dashboardResponse.json().catch(() => ({}));
        console.log(`   Error: ${errorData.error || 'Unknown error'}`);
      }

    } else {
      console.log('❌ Login failed');
      const errorData = await response.json().catch(() => ({}));
      console.log(`   Error: ${errorData.error || 'Unknown error'}`);
    }

  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('   1. Make sure backend is running: python start_dev.py');
    console.log('   2. Check if backend is on port 5000');
    console.log('   3. Verify database has admin user');
    console.log('   4. Check backend logs for errors');
  }
}

// Run the test
testBackendConnection();
