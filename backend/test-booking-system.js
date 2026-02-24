const axios = require('axios');

async function testBookingSystem() {
  try {
    console.log('🔔 Testing Pet Booking System\n');
    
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
      const petToBook = pets[0];
      console.log(`✅ Found pet: ${petToBook.name}`);
      
      // Step 3: Customer books pet
      console.log('\n3️⃣ Customer books pet...');
      const bookResponse = await axios.patch(`http://localhost:5000/api/pets/${petToBook._id}/book`, {}, {
        headers: {
          'Authorization': `Bearer ${customerToken}`
        }
      });
      
      if (bookResponse.data.success) {
        console.log('✅ Pet booked successfully!');
        console.log('   Status:', bookResponse.data.data.status);
        console.log('   Booked At:', bookResponse.data.data.bookedAt);
        
        // Step 4: Login as admin and check booked pets
        console.log('\n4️⃣ Admin login to check booked pets...');
        const adminLogin = await axios.post('http://localhost:5000/api/auth/login', {
          email: 'admin@pawsitive.com',
          password: 'admin123'
        });
        
        const adminToken = adminLogin.data.token;
        console.log('✅ Admin login successful');
        
        // Step 5: Get booked pets
        console.log('\n5️⃣ Checking booked pets...');
        const bookedResponse = await axios.get('http://localhost:5000/api/pets/booked', {
          headers: {
            'Authorization': `Bearer ${adminToken}`
          }
        });
        
        if (bookedResponse.data.success && bookedResponse.data.data.length > 0) {
          const bookedPet = bookedResponse.data.data[0];
          console.log('✅ Booked pet found!');
          console.log('   Pet Name:', bookedPet.name);
          console.log('   Status:', bookedPet.status);
          console.log('   Booked By:', bookedPet.bookedBy.name);
          console.log('   Customer Email:', bookedPet.bookedBy.email);
          console.log('   Booked At:', bookedPet.bookedAt);
        } else {
          console.log('❌ No booked pets found');
        }
        
        // Step 6: Check notifications
        console.log('\n6️⃣ Checking notifications...');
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
        }
        
      } else {
        console.log('❌ Booking failed:', bookResponse.data);
      }
    } else {
      console.log('ℹ️ No pets available for booking');
    }
    
  } catch (error) {
    console.log('❌ Test failed:', error.response?.data || error.message);
  }
}

testBookingSystem();
