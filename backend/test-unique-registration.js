const axios = require('axios');

async function testUniqueRegistration() {
  try {
    console.log('🧪 Testing with Unique Email\n');
    
    // Generate unique email with timestamp
    const timestamp = Date.now();
    const uniqueEmail = `user${timestamp}@example.com`;
    
    const userData = {
      name: 'Unique Test User',
      email: uniqueEmail,
      phone: '+1 (555) 000-9999',
      password: 'password123'
    };
    
    console.log('📝 Registration data:');
    console.log('   Name:', userData.name);
    console.log('   Email:', userData.email);
    console.log('   Phone:', userData.phone);
    console.log('   Password:', userData.password);
    
    console.log('\n🔄 Sending registration request...');
    
    const response = await axios.post('http://localhost:3000/api/auth/register', userData);
    
    console.log('✅ Registration successful!');
    console.log('   Success:', response.data.success);
    console.log('   User ID:', response.data.user.id);
    console.log('   Name:', response.data.user.name);
    console.log('   Email:', response.data.user.email);
    
  } catch (error) {
    console.log('❌ Registration failed:');
    console.log('   Status:', error.response?.status);
    console.log('   Message:', error.response?.data?.message);
    
    if (error.response?.data?.errors) {
      console.log('   Validation errors:');
      error.response.data.errors.forEach(err => {
        console.log(`     - ${err.param}: ${err.msg}`);
      });
    }
  }
}

testUniqueRegistration();
