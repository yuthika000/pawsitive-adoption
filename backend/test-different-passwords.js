const axios = require('axios');

async function testDifferentPasswords() {
  const passwords = ['password123', 'yuthika123', '123456', 'password'];
  
  for (const password of passwords) {
    try {
      console.log(`🔍 Testing password: ${password}`);
      
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: 'msyuthika0@gmail.com',
        password: password
      });
      
      if (response.data.success) {
        console.log(`✅ Success with password: ${password}`);
        
        // Now test adoption
        const petsResponse = await axios.get('http://localhost:5000/api/pets');
        const pets = petsResponse.data.data;
        
        if (pets.length > 0) {
          const petToAdopt = pets[0];
          console.log(`🐕 Trying to adopt: ${petToAdopt.name}`);
          
          const adoptResponse = await axios.patch(`http://localhost:5000/api/pets/${petToAdopt._id}/adopt`, {}, {
            headers: {
              'Authorization': `Bearer ${response.data.token}`
            }
          });
          
          if (adoptResponse.data.success) {
            console.log('✅ Adoption successful!');
            return;
          } else {
            console.log('❌ Adoption failed:', adoptResponse.data);
          }
        }
      }
    } catch (error) {
      console.log(`❌ Failed with ${password}:`, error.response?.data?.message);
    }
  }
  
  console.log('❌ No working password found');
}

testDifferentPasswords();
