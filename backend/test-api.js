const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testAPI() {
  try {
    console.log('🧪 Testing Pawsitive Adoption API...\n');

    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const health = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health check:', health.data);

    // Test user registration
    console.log('\n2. Testing user registration...');
    const register = await axios.post(`${API_BASE}/auth/register`, {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    });
    console.log('✅ Registration successful:', register.data);

    // Test user login
    console.log('\n3. Testing user login...');
    const login = await axios.post(`${API_BASE}/auth/login`, {
      email: 'john@example.com',
      password: 'password123'
    });
    console.log('✅ Login successful:', login.data);

    const token = login.data.token;

    // Test getting pets (public)
    console.log('\n4. Testing get pets (public)...');
    const pets = await axios.get(`${API_BASE}/pets`);
    console.log('✅ Get pets successful:', pets.data);

    // Test creating a pet (admin only - will fail)
    console.log('\n5. Testing create pet (should fail - not admin)...');
    try {
      const createPet = await axios.post(`${API_BASE}/pets`, {
        name: 'Buddy',
        animalType: 'Dog',
        breed: 'Golden Retriever',
        gender: 'Male',
        color: 'Golden',
        age: '2 years',
        description: 'Friendly dog looking for a home'
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('❌ This should have failed!');
    } catch (error) {
      console.log('✅ Correctly failed with:', error.response.data);
    }

    console.log('\n🎉 API tests completed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testAPI();
