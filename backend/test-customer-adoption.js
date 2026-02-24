const axios = require('axios');

async function testCustomerAdoption() {
  try {
    console.log('🧪 Testing Customer Adoption...\n');
    
    // Step 1: Login as customer
    console.log('1️⃣ Customer login...');
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'msyuthika0@gmail.com',
      password: 'password123'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Customer login successful');
    
    // Step 2: Get available pets
    console.log('\n2️⃣ Getting available pets...');
    const petsResponse = await axios.get('http://localhost:5000/api/pets');
    const pets = petsResponse.data.data;
    
    if (pets.length > 0) {
      const petToAdopt = pets[0];
      console.log(`✅ Found pet: ${petToAdopt.name} (${petToAdopt._id})`);
      
      // Step 3: Try to adopt the pet
      console.log('\n3️⃣ Attempting to adopt pet...');
      const adoptResponse = await axios.patch(`http://localhost:5000/api/pets/${petToAdopt._id}/adopt`, {}, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (adoptResponse.data.success) {
        console.log('✅ Pet adoption successful!');
        console.log('   Pet status:', adoptResponse.data.data.status);
      } else {
        console.log('❌ Adoption failed:', adoptResponse.data);
      }
    } else {
      console.log('ℹ️ No pets available for adoption');
    }
    
  } catch (error) {
    console.log('❌ Test failed:');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data);
    console.log('Full error:', error.message);
  }
}

testCustomerAdoption();
