const axios = require('axios');

async function testFrontendExact() {
  try {
    console.log('🧪 Testing exact frontend request...');
    
    // This is exactly what your React frontend sends
    const requestData = {
      name: 'M.S.Yuthika',
      email: 'msyuthika0@gmail.com',
      password: 'password123'
    };
    
    console.log('📤 Sending data:', JSON.stringify(requestData, null, 2));
    
    const response = await axios.post('http://localhost:5000/api/auth/register', requestData, {
      headers: {
        'Content-Type': 'application/json',
        'Origin': 'http://localhost:3000'
      }
    });
    
    console.log('✅ Registration successful!');
    console.log('Response:', response.data);
    
  } catch (error) {
    console.log('❌ Registration failed:');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data);
    console.log('Full error:', error.message);
  }
}

testFrontendExact();
