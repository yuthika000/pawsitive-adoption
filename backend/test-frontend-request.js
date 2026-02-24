const axios = require('axios');

async function testFrontendRequest() {
  try {
    console.log('🌐 Testing exact frontend request pattern\n');
    
    // Step 1: Admin login (same as frontend)
    console.log('1️⃣ Admin login...');
    const adminLogin = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@pawsitive.com',
      password: 'admin123'
    });
    
    const adminToken = adminLogin.data.token;
    console.log('✅ Admin login successful');
    
    // Step 2: Test notifications with exact same headers as frontend
    console.log('\n2️⃣ Testing notifications with frontend headers...');
    try {
      const notificationsResponse = await fetch('http://localhost:5000/api/notifications', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (notificationsResponse.ok) {
        const data = await notificationsResponse.json();
        console.log('✅ Notifications endpoint working with fetch');
        console.log('   Count:', data.count);
      } else {
        console.log('❌ Notifications failed with fetch:', notificationsResponse.status, notificationsResponse.statusText);
      }
    } catch (error) {
      console.log('❌ Notifications fetch error:', error.message);
    }
    
    // Step 3: Test pets with exact same headers as frontend
    console.log('\n3️⃣ Testing pets with frontend headers...');
    try {
      const petsResponse = await fetch('http://localhost:5000/api/pets', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (petsResponse.ok) {
        const data = await petsResponse.json();
        console.log('✅ Pets endpoint working with fetch');
        console.log('   Count:', data.count);
      } else {
        console.log('❌ Pets failed with fetch:', petsResponse.status, petsResponse.statusText);
      }
    } catch (error) {
      console.log('❌ Pets fetch error:', error.message);
    }
    
  } catch (error) {
    console.log('❌ Test failed:', error.message);
  }
}

testFrontendRequest();
