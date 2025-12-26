const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const fixAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/seed-ecommerce', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const email = process.argv[2] || 'admin@example.com';
    const password = process.argv[3] || 'password123';
    const name = process.argv[4] || 'Admin Name';

    // Delete existing admin user if exists
    await User.deleteOne({ email });
    console.log('Deleted existing user with email:', email);

    // Create new admin user with plain password (pre-save hook will hash it)
    const admin = new User({
      name,
      email,
      password: password, // Pre-save hook will hash this
      isAdmin: true
    });
    
    await admin.save();
    console.log('✅ Admin user created successfully!');
    console.log('\nAdmin credentials:');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('\nYou can now login with these credentials.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error fixing admin:', error);
    process.exit(1);
  }
};

fixAdmin();

