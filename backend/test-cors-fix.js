const axios = require('axios');

async function testCORS() {
  try {
    console.log('🔍 Testing CORS and API endpoints\n');
    
    // Step 1: Admin login
    console.log('1️⃣ Admin login...');
    const adminLogin = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@pawsitive.com',
      password: 'admin123'
    });
    
    const adminToken = adminLogin.data.token;
    console.log('✅ Admin login successful');
    
    // Step 2: Test notifications endpoint
    console.log('\n2️⃣ Testing notifications endpoint...');
    try {
      const notificationsResponse = await axios.get('http://localhost:5000/api/notifications', {
        headers: {
          'Authorization': `Bearer ${adminToken}`
        }
      });
      console.log('✅ Notifications endpoint working');
      console.log('   Count:', notificationsResponse.data.count);
    } catch (error) {
      console.log('❌ Notifications endpoint failed:', error.response?.status, error.response?.data?.message || error.message);
    }
    
    // Step 3: Test pets endpoint
    console.log('\n3️⃣ Testing pets endpoint...');
    try {
      const petsResponse = await axios.get('http://localhost:5000/api/pets');
      console.log('✅ Pets endpoint working');
      console.log('   Count:', petsResponse.data.count);
    } catch (error) {
      console.log('❌ Pets endpoint failed:', error.response?.status, error.response?.data?.message || error.message);
    }
    
    // Step 4: Test admin pets endpoint
    console.log('\n4️⃣ Testing admin pets endpoint...');
    try {
      const adminPetsResponse = await axios.get('http://localhost:5000/api/pets/admin/all', {
        headers: {
          'Authorization': `Bearer ${adminToken}`
        }
      });
      console.log('✅ Admin pets endpoint working');
      console.log('   Count:', adminPetsResponse.data.count);
    } catch (error) {
      console.log('❌ Admin pets endpoint failed:', error.response?.status, error.response?.data?.message || error.message);
    }
    
  } catch (error) {
    console.log('❌ Test failed:', error.response?.data || error.message);
  }
}

testCORS();
