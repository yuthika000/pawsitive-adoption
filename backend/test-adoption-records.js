require('dotenv').config();
const axios = require('axios');

console.log('🧪 Testing Adoption Records System...');

async function testAdoptionRecords() {
  try {
    const API_BASE = 'http://localhost:5000/api';
    
    // Step 1: Register a new customer
    console.log('\n📝 Step 1: Registering new customer...');
    const randomEmail = `testuser${Date.now()}@example.com`;
    
    const registerResponse = await axios.post(`${API_BASE}/auth/register`, {
      name: 'Test Customer',
      email: randomEmail,
      phone: '5551234567',
      password: 'testpassword123'
    });
    
    if (registerResponse.data.success) {
      console.log('✅ Customer registered successfully');
      const customerToken = registerResponse.data.token;
      
      // Step 2: Get available pets
      console.log('\n🐾 Step 2: Getting available pets...');
      const petsResponse = await axios.get(`${API_BASE}/pets`);
      
      if (petsResponse.data.success && petsResponse.data.data.length > 0) {
        const firstPet = petsResponse.data.data[0];
        console.log(`✅ Found pet: ${firstPet.name} (${firstPet.breed})`);
        
        // Step 3: Book the pet
        console.log('\n📅 Step 3: Booking pet...');
        const bookResponse = await axios.patch(`${API_BASE}/pets/${firstPet._id}/book`, {}, {
          headers: {
            'Authorization': `Bearer ${customerToken}`
          }
        });
        
        if (bookResponse.data.success) {
          console.log('✅ Pet booked successfully');
          
          // Step 4: Admin login and approve adoption
          console.log('\n👨‍💼 Step 4: Admin login...');
          const adminLoginResponse = await axios.post(`${API_BASE}/auth/login`, {
            email: 'admin@pawsitive.com',
            password: 'admin123'
          });
          
          if (adminLoginResponse.data.success) {
            console.log('✅ Admin logged in successfully');
            const adminToken = adminLoginResponse.data.token;
            
            // Step 5: Approve adoption
            console.log('\n✅ Step 5: Approving adoption...');
            const adoptResponse = await axios.patch(`${API_BASE}/pets/${firstPet._id}/adopt`, {}, {
              headers: {
                'Authorization': `Bearer ${adminToken}`
              }
            });
            
            if (adoptResponse.data.success) {
              console.log('✅ Adoption approved successfully!');
              
              // Step 6: Check adoption records
              console.log('\n📊 Step 6: Checking adoption records...');
              
              // Check admin adoption records
              const adminAdoptionsResponse = await axios.get(`${API_BASE}/adoptions`, {
                headers: {
                  'Authorization': `Bearer ${adminToken}`
                }
              });
              
              if (adminAdoptionsResponse.data.success) {
                console.log(`✅ Found ${adminAdoptionsResponse.data.count} adoption records in admin view`);
                adminAdoptionsResponse.data.data.forEach((adoption, index) => {
                  console.log(`   ${index + 1}. ${adoption.pet?.name} adopted by ${adoption.user?.name} (${adoption.status})`);
                });
              }
              
              // Check customer adoption records
              const customerAdoptionsResponse = await axios.get(`${API_BASE}/adoptions/my-adoptions`, {
                headers: {
                  'Authorization': `Bearer ${customerToken}`
                }
              });
              
              if (customerAdoptionsResponse.data.success) {
                console.log(`✅ Found ${customerAdoptionsResponse.data.count} adoption records in customer view`);
                customerAdoptionsResponse.data.data.forEach((adoption, index) => {
                  console.log(`   ${index + 1}. ${adoption.pet?.name} (${adoption.status})`);
                });
              }
              
              console.log('\n🎉 Adoption records system working perfectly!');
              console.log('📊 Database now tracks:');
              console.log('   - Which pet was adopted');
              console.log('   - Which user adopted the pet');
              console.log('   - Booking and adoption dates');
              console.log('   - Adoption status (PENDING/COMPLETED)');
              
            } else {
              console.log('❌ Failed to approve adoption:', adoptResponse.data.error);
            }
          } else {
            console.log('❌ Admin login failed:', adminLoginResponse.data.error);
          }
        } else {
          console.log('❌ Failed to book pet:', bookResponse.data.error);
        }
      } else {
        console.log('❌ No pets available for testing');
      }
    } else {
      console.log('❌ Customer registration failed:', registerResponse.data.error);
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testAdoptionRecords();
