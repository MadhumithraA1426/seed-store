const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/seed-ecommerce', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const email = process.argv[2] || 'admin@seedstore.com';
    const password = process.argv[3] || 'admin123';
    const name = process.argv[4] || 'Admin';

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      existingUser.isAdmin = true;
      // Set plain password - pre-save hook will hash it
      existingUser.password = password;
      await existingUser.save();
      console.log('Existing user updated to admin:', email);
    } else {
      // Set plain password - pre-save hook will hash it automatically
      const admin = new User({
        name,
        email,
        password: password, // Let the pre-save hook hash it
        isAdmin: true
      });
      await admin.save();
      console.log('Admin user created:', email);
    }

    console.log('Admin credentials:');
    console.log('Email:', email);
    console.log('Password:', password);
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();

