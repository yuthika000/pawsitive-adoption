const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function deleteUser(email) {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const result = await User.deleteOne({ email });
    
    if (result.deletedCount > 0) {
      console.log(`✅ User ${email} deleted successfully`);
      console.log('🎉 You can now register again with the same email');
    } else {
      console.log('ℹ️ User not found in database');
    }

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error:', error);
  }
}

const email = process.argv[2];
if (!email) {
  console.log('Usage: node delete-user.js <email>');
  process.exit(1);
}

deleteUser(email);
