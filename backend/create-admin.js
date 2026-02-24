const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function createAdmin() {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@pawsitive.com' });
    if (existingAdmin) {
      console.log('Admin user already exists');
      await mongoose.disconnect();
      return;
    }

    // Create admin user
    const admin = await User.create({
      name: 'Administrator',
      email: 'admin@pawsitive.com',
      password: 'admin123',
      role: 'ADMIN'
    });

    console.log('✅ Admin user created successfully:');
    console.log('Email: admin@pawsitive.com');
    console.log('Password: admin123');
    console.log('Role:', admin.role);

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
}

createAdmin();
