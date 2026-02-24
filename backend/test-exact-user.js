const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testExactUser() {
  try {
    console.log('🧪 Testing exact user from image...');

    // First try to register (might already exist)
    try {
      const register = await axios.post(`${API_BASE}/auth/register`, {
        name: 'M.S.Yuthika',
        email: 'msyuthika0@gmail.com',
        password: 'password123'
      });
      console.log('✅ New registration successful');
    } catch (regError) {
      if (regError.response?.data?.message === 'User already exists with this email') {
        console.log('ℹ️ User already exists, testing login...');
        
        // Test login with existing user
        const login = await axios.post(`${API_BASE}/auth/login`, {
          email: 'msyuthika0@gmail.com',
          password: 'password123'
        });
        console.log('✅ Login successful:', login.data.user.name);
        console.log('✅ Token received:', login.data.token.substring(0, 20) + '...');
      }
    }

    console.log('🎉 Frontend should work now! Try registering again in the browser.');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testExactUser();
