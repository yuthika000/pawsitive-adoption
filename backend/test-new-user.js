const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testNewUser() {
  try {
    console.log('🧪 Testing new user registration...');

    // Register a new customer
    const register = await axios.post(`${API_BASE}/auth/register`, {
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password123'
    });
    console.log('✅ New user registered:', register.data.user.name);

    // Login with the new user
    const login = await axios.post(`${API_BASE}/auth/login`, {
      email: 'jane@example.com',
      password: 'password123'
    });
    console.log('✅ User login successful:', login.data.user.name);

    console.log('🎉 Frontend-Backend integration test successful!');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testNewUser();
