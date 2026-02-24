const axios = require('axios');

async function debugBookedPets() {
  try {
    console.log('🔍 Debugging booked pets endpoint...');
    
    // Login as admin
    const adminLogin = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@pawsitive.com',
      password: 'admin123'
    });
    
    const adminToken = adminLogin.data.token;
    console.log('✅ Admin login successful');
    
    // Try different endpoints
    const endpoints = [
      '/api/pets/booked',
      '/api/pets/admin/all',
      '/api/pets'
    ];
    
    for (const endpoint of endpoints) {
      try {
        console.log(`\n🔍 Testing ${endpoint}...`);
        const response = await axios.get(`http://localhost:5000${endpoint}`, {
          headers: {
            'Authorization': `Bearer ${adminToken}`
          }
        });
        
        console.log(`✅ ${endpoint} - Status: ${response.status}`);
        console.log(`   Data count: ${response.data.count || response.data.data?.length || 0}`);
        
        if (response.data.data && response.data.data.length > 0) {
          const firstPet = response.data.data[0];
          console.log(`   First pet: ${firstPet.name} - Status: ${firstPet.status}`);
        }
      } catch (error) {
        console.log(`❌ ${endpoint} - Error: ${error.response?.status} - ${error.response?.data?.message}`);
      }
    }
    
  } catch (error) {
    console.log('❌ Debug failed:', error.message);
  }
}

debugBookedPets();
