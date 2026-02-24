const axios = require('axios');

async function testPhoneNumber() {
  try {
    console.log('📱 Testing Phone Number Functionality\n');
    
    // Step 1: Register a new customer with phone number
    console.log('1️⃣ Registering customer with phone number...');
    const registerResponse = await axios.post('http://localhost:5000/api/auth/register', {
      name: 'Alice Johnson',
      email: 'alice.johnson@example.com',
      phone: '+1 (555) 555-1234',
      password: 'password123'
    });
    
    if (registerResponse.data.success) {
      console.log('✅ Customer registered with phone number!');
      console.log('   Name:', registerResponse.data.user.name);
      console.log('   Email:', registerResponse.data.user.email);
      console.log('   Token received');
      
      const customerToken = registerResponse.data.token;
      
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
          
          // Step 4: Admin login and check booked pets with phone number
          console.log('\n4️⃣ Admin login to check booked pets...');
          const adminLogin = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'admin@pawsitive.com',
            password: 'admin123'
          });
          
          const adminToken = adminLogin.data.token;
          console.log('✅ Admin login successful');
          
          // Step 5: Get all pets to see booked pet details
          console.log('\n5️⃣ Checking booked pets with phone number...');
          const allPetsResponse = await axios.get('http://localhost:5000/api/pets/admin/all', {
            headers: {
              'Authorization': `Bearer ${adminToken}`
            }
          });
          
          if (allPetsResponse.data.success) {
            const bookedPet = allPetsResponse.data.data.find(pet => pet.status === 'Booked');
            
            if (bookedPet) {
              console.log('✅ Booked pet found with customer details!');
              console.log('   Pet Name:', bookedPet.name);
              console.log('   Customer Name:', bookedPet.bookedBy.name);
              console.log('   Customer Email:', bookedPet.bookedBy.email);
              console.log('   Customer Phone:', bookedPet.bookedBy.phone);
              console.log('   Booked At:', bookedPet.bookedAt);
            } else {
              console.log('❌ No booked pet found');
            }
          }
        } else {
          console.log('❌ Booking failed:', bookResponse.data);
        }
      } else {
        console.log('ℹ️ No pets available for booking');
      }
    } else {
      console.log('❌ Registration failed:', registerResponse.data);
    }
    
  } catch (error) {
    console.log('❌ Test failed:', error.response?.data || error.message);
  }
}

testPhoneNumber();
