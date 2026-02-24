const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function debugRegister() {
  try {
    console.log('🔍 Testing registration endpoint...');
    
    const response = await axios.post(`${API_BASE}/auth/register`, {
      name: 'M.S.Yuthika',
      email: 'msyuthika0@gmail.com',
      password: 'password123'
    });
    
    console.log('✅ Registration successful:', response.data);
    
  } catch (error) {
    console.log('❌ Registration failed:');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data);
    console.log('Full error:', error.message);
  }
}

debugRegister();
