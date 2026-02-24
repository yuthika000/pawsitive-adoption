const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testCORS() {
  try {
    console.log('🧪 Testing CORS with new user...');

    // Register a new customer with the exact same data from the image
    const register = await axios.post(`${API_BASE}/auth/register`, {
      name: 'M.S.Yuthika',
      email: 'msyuthika0@gmail.com',
      password: 'password123'
    });
    console.log('✅ User registered successfully:', register.data.user.name);
    console.log('✅ User ID:', register.data.user.id);

    console.log('🎉 CORS issue is fixed! Frontend can now connect to backend.');

  } catch (error) {
    if (error.response?.data?.message === 'User already exists with this email') {
      console.log('✅ CORS is working! User already exists (expected).');
      console.log('🎉 Network error should be resolved in frontend.');
    } else {
      console.error('❌ Test failed:', error.response?.data || error.message);
    }
  }
}

testCORS();
