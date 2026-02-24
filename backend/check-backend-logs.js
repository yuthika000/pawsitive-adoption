const express = require('express');
const User = require('./models/User');
require('dotenv').config();

// Check what's in the database
async function checkDatabase() {
  try {
    await require('mongoose').connect(process.env.MONGODB_URI);
    console.log('🔍 Checking database for existing users...');
    
    const existingUser = await User.findOne({ email: 'msyuthika0@gmail.com' });
    if (existingUser) {
      console.log('❌ User already exists in database:');
      console.log('  Name:', existingUser.name);
      console.log('  Email:', existingUser.email);
      console.log('  ID:', existingUser._id);
      console.log('  Created:', existingUser.createdAt);
    } else {
      console.log('✅ User does not exist in database');
    }
    
    // List all users
    const allUsers = await User.find({});
    console.log('\n📋 All users in database:');
    allUsers.forEach((user, index) => {
      console.log(`${index + 1}. ${user.name} (${user.email}) - ${user.role}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database error:', error);
    process.exit(1);
  }
}

checkDatabase();
