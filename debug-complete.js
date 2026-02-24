const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function completeDebug() {
  console.log('🔍 Complete Debugging Process\n');
  
  // 1. Test health endpoint
  try {
    const health = await axios.get(`${API_BASE}/health`);
    console.log('✅ Backend Health:', health.data.message);
  } catch (error) {
    console.log('❌ Backend not responding:', error.message);
    return;
  }

  // 2. Clear the user if exists
  try {
    const mongoose = require('mongoose');
    const User = require('./models/User');
    require('dotenv').config();
    
    await mongoose.connect(process.env.MONGODB_URI);
    await User.deleteOne({ email: 'msyuthika0@gmail.com' });
    console.log('✅ User cleared from database');
    await mongoose.disconnect();
  } catch (error) {
    console.log('ℹ️ Could not clear user:', error.message);
  }

  // 3. Test registration with exact data
  try {
    console.log('\n🧪 Testing registration with exact form data...');
    const response = await axios.post(`${API_BASE}/auth/register`, {
      name: 'M.S.Yuthika',
      email: 'msyuthika0@gmail.com',
      password: 'password123'
    });
    
    console.log('✅ Registration SUCCESS!');
    console.log('User ID:', response.data.user.id);
    console.log('User Name:', response.data.user.name);
    console.log('User Email:', response.data.user.email);
    console.log('Token (first 20 chars):', response.data.token.substring(0, 20) + '...');
    
    console.log('\n🎉 Backend is working perfectly!');
    console.log('📱 The issue is in the frontend. Try these steps:');
    console.log('1. Clear browser cache (Ctrl+Shift+R)');
    console.log('2. Open browser dev tools (F12)');
    console.log('3. Check Console tab for JavaScript errors');
    console.log('4. Check Network tab for failed requests');
    console.log('5. Try registering again in the browser');
    
  } catch (error) {
    console.log('❌ Registration failed:');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data);
  }
}

completeDebug();
