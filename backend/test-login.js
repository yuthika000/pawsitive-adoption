const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testLogin() {
  try {
    console.log('🧪 Testing customer login...');
    
    // Test login with the user's credentials
    const response = await axios.post(`${API_BASE}/auth/login`, {
      email: 'msyuthika0@gmail.com',
      password: 'password123'  // Assuming this was the password used
    });
    
    console.log('✅ Login successful!');
    console.log('User:', response.data.user.name);
    console.log('Email:', response.data.user.email);
    console.log('Role:', response.data.user.role);
    console.log('Token (first 20 chars):', response.data.token.substring(0, 20) + '...');
    
  } catch (error) {
    console.log('❌ Login failed:');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data);
    console.log('Full error:', error.message);
    
    if (error.response?.status === 401) {
      console.log('\n💡 This might be a password mismatch.');
      console.log('Try using the same password you used during registration.');
    }
  }
}

testLogin();
