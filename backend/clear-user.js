const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function clearUser() {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Delete the specific user
    const result = await User.deleteOne({ email: 'msyuthika0@gmail.com' });
    
    if (result.deletedCount > 0) {
      console.log('✅ User msyuthika0@gmail.com deleted successfully');
      console.log('🎉 You can now register again with the same email');
    } else {
      console.log('ℹ️ User not found in database');
    }

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error:', error);
  }
}

clearUser();
