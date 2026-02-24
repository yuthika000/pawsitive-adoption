const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testAdminAPI() {
  try {
    console.log('🧪 Testing Admin API Functionality...\n');

    // Login as admin
    console.log('1. Logging in as admin...');
    const adminLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@pawsitive.com',
      password: 'admin123'
    });
    console.log('✅ Admin login successful');
    const adminToken = adminLogin.data.token;

    // Create a pet
    console.log('\n2. Creating a new pet...');
    const newPet = await axios.post(`${API_BASE}/pets`, {
      name: 'Buddy',
      animalType: 'Dog',
      breed: 'Golden Retriever',
      gender: 'Male',
      color: 'Golden',
      age: '2 years',
      description: 'Friendly and energetic dog looking for a loving home'
    }, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Pet created successfully:', newPet.data.data.name);
    const petId = newPet.data.data._id;

    // Get all pets (public)
    console.log('\n3. Getting all available pets...');
    const pets = await axios.get(`${API_BASE}/pets`);
    console.log('✅ Found', pets.data.count, 'available pets');

    // Get single pet
    console.log('\n4. Getting single pet details...');
    const pet = await axios.get(`${API_BASE}/pets/${petId}`);
    console.log('✅ Pet details:', pet.data.data.name, '-', pet.data.data.breed);

    // Update pet
    console.log('\n5. Updating pet...');
    const updatedPet = await axios.put(`${API_BASE}/pets/${petId}`, {
      name: 'Buddy Updated',
      animalType: 'Dog',
      breed: 'Golden Retriever',
      gender: 'Male',
      color: 'Golden',
      age: '2 years',
      description: 'Friendly and energetic dog looking for a loving home - Updated description'
    }, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Pet updated successfully:', updatedPet.data.data.name);

    // Mark pet as adopted
    console.log('\n6. Marking pet as adopted...');
    const adoptedPet = await axios.patch(`${API_BASE}/pets/${petId}/adopt`, {}, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Pet marked as adopted:', adoptedPet.data.data.status);

    // Get all pets (admin view - includes adopted)
    console.log('\n7. Getting all pets (admin view)...');
    const allPets = await axios.get(`${API_BASE}/pets/admin/all`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Total pets in system:', allPets.data.total);

    // Test search functionality
    console.log('\n8. Testing search functionality...');
    const searchResults = await axios.get(`${API_BASE}/pets?animalType=Dog&gender=Male`);
    console.log('✅ Search results:', searchResults.data.count, 'dogs found');

    // Delete pet
    console.log('\n9. Deleting pet...');
    await axios.delete(`${API_BASE}/pets/${petId}`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Pet deleted successfully');

    console.log('\n🎉 All admin API tests completed successfully!');

  } catch (error) {
    console.error('❌ Admin test failed:', error.response?.data || error.message);
  }
}

testAdminAPI();
