const axios = require('axios');

async function debugRegistration() {
  try {
    console.log('🔍 Debugging Registration Issue\n');
    
    // Test different registration payloads
    const testCases = [
      {
        name: 'Test Case 1 - All fields',
        data: {
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+1 (555) 123-4567',
          password: 'password123'
        }
      },
      {
        name: 'Test Case 2 - No phone formatting',
        data: {
          name: 'Jane Smith',
          email: 'jane.smith@example.com',
          phone: '5559876543',
          password: 'password123'
        }
      },
      {
        name: 'Test Case 3 - Minimal valid',
        data: {
          name: 'Bob Wilson',
          email: 'bob@example.com',
          phone: '1234567890',
          password: '123456'
        }
      }
    ];
    
    for (const testCase of testCases) {
      console.log(`\n📝 ${testCase.name}`);
      console.log('Data:', JSON.stringify(testCase.data, null, 2));
      
      try {
        const response = await axios.post('http://localhost:3000/api/auth/register', testCase.data);
        console.log('✅ Success:', response.data.success);
        if (response.data.success) {
          console.log('   User ID:', response.data.user.id);
          console.log('   Name:', response.data.user.name);
        }
      } catch (error) {
        console.log('❌ Failed:', error.response?.status);
        if (error.response?.data) {
          console.log('   Error details:', JSON.stringify(error.response.data, null, 2));
        }
      }
    }
    
  } catch (error) {
    console.log('❌ Debug failed:', error.message);
  }
}

debugRegistration();
