const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testPetCreation() {
  try {
    console.log('🧪 Testing pet creation...');
    
    // First login as admin to get token
    const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@pawsitive.com',
      password: 'admin123'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Admin login successful');
    
    // Create a test pet
    const petData = {
      name: 'Buddy',
      animalType: 'Dog',
      breed: 'Golden Retriever',
      gender: 'Male',
      color: 'Golden',
      age: '2 years',
      description: 'Friendly and energetic dog looking for a loving home'
    };
    
    console.log('📤 Creating pet:', petData);
    
    const petResponse = await axios.post(`${API_BASE}/pets`, petData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Pet created successfully!');
    console.log('Pet ID:', petResponse.data.data._id);
    console.log('Pet Name:', petResponse.data.data.name);
    console.log('Pet Status:', petResponse.data.data.status);
    
  } catch (error) {
    console.log('❌ Pet creation failed:');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data);
    console.log('Full error:', error.message);
  }
}

testPetCreation();
