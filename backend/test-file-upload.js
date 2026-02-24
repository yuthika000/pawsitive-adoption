const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data');

async function testFileUpload() {
  try {
    console.log('🧪 Testing file upload functionality...');
    
    // First login as admin
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@pawsitive.com',
      password: 'admin123'
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Admin login successful');
    
    // Create a test image file (simulate upload)
    const testImagePath = 'test-image.jpg';
    const testImageContent = Buffer.from('fake-image-content-for-testing');
    fs.writeFileSync(testImagePath, testImageContent);
    
    // Create FormData for file upload
    const formData = new FormData();
    formData.append('name', 'Test Pet with Image');
    formData.append('animalType', 'Dog');
    formData.append('breed', 'Test Breed');
    formData.append('gender', 'Male');
    formData.append('color', 'Brown');
    formData.append('age', '2 years');
    formData.append('description', 'Test pet with uploaded image');
    formData.append('image', fs.createReadStream(testImagePath));
    
    console.log('📤 Uploading pet with image...');
    
    const response = await axios.post('http://localhost:5000/api/pets', formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        ...formData.getHeaders()
      }
    });
    
    console.log('✅ Pet with image created successfully!');
    console.log('Pet ID:', response.data.data._id);
    console.log('Image URL:', response.data.data.image);
    
    // Clean up test file
    fs.unlinkSync(testImagePath);
    
  } catch (error) {
    console.log('❌ File upload test failed:');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data);
    console.log('Full error:', error.message);
  }
}

testFileUpload();
