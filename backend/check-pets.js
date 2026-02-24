const mongoose = require('mongoose');
const Pet = require('./models/Pet');
require('dotenv').config();

async function checkPets() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('🔍 Checking pets in database...');
    
    const allPets = await Pet.find({});
    console.log(`\n📋 Found ${allPets.length} pets in database:`);
    allPets.forEach((pet, index) => {
      console.log(`${index + 1}. ${pet.name} (${pet.animalType} - ${pet.breed}) - ${pet.status}`);
    });
    
    if (allPets.length === 0) {
      console.log('No pets found in database.');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database error:', error);
    process.exit(1);
  }
}

checkPets();
