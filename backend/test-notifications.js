const axios = require('axios');

async function testNotifications() {
  try {
    console.log('🔔 Testing Notification System\n');
    
    // Step 1: Login as customer
    console.log('1️⃣ Customer login...');
    const customerLogin = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'msyuthika0@gmail.com',
      password: 'yuthika123'
    });
    
    const customerToken = customerLogin.data.token;
    console.log('✅ Customer login successful');
    
    // Step 2: Get available pets
    console.log('\n2️⃣ Getting available pets...');
    const petsResponse = await axios.get('http://localhost:5000/api/pets');
    const pets = petsResponse.data.data;
    
    if (pets.length > 0) {
      const petToAdopt = pets[0];
      console.log(`✅ Found pet: ${petToAdopt.name}`);
      
      // Step 3: Customer adopts pet (should create notification)
      console.log('\n3️⃣ Customer adopts pet...');
      const adoptResponse = await axios.patch(`http://localhost:5000/api/pets/${petToAdopt._id}/adopt`, {}, {
        headers: {
          'Authorization': `Bearer ${customerToken}`
        }
      });
      
      if (adoptResponse.data.success) {
        console.log('✅ Pet adopted successfully!');
        
        // Step 4: Login as admin and check notifications
        console.log('\n4️⃣ Admin login to check notifications...');
        const adminLogin = await axios.post('http://localhost:5000/api/auth/login', {
          email: 'admin@pawsitive.com',
          password: 'admin123'
        });
        
        const adminToken = adminLogin.data.token;
        console.log('✅ Admin login successful');
        
        // Step 5: Get notifications
        console.log('\n5️⃣ Checking admin notifications...');
        const notifResponse = await axios.get('http://localhost:5000/api/notifications', {
          headers: {
            'Authorization': `Bearer ${adminToken}`
          }
        });
        
        if (notifResponse.data.success && notifResponse.data.data.length > 0) {
          const notification = notifResponse.data.data[0];
          console.log('✅ Notification received!');
          console.log('   Title:', notification.title);
          console.log('   Message:', notification.message);
          console.log('   Type:', notification.type);
          console.log('   Read:', notification.isRead);
          console.log('   Created:', notification.createdAt);
        } else {
          console.log('❌ No notifications found');
        }
      } else {
        console.log('❌ Adoption failed:', adoptResponse.data);
      }
    } else {
      console.log('ℹ️ No pets available for adoption');
    }
    
  } catch (error) {
    console.log('❌ Test failed:', error.response?.data || error.message);
  }
}

testNotifications();
