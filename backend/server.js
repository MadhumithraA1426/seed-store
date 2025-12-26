const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/recommendations', require('./routes/recommendations'));

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/seed-ecommerce', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    console.error('\n⚠️  SOLUTION:');
    console.error('1. If using LOCAL MongoDB:');
    console.error('   - Start MongoDB service: net start MongoDB');
    console.error('   - Or install MongoDB from: https://www.mongodb.com/try/download/community');
    console.error('\n2. If using MongoDB Atlas (Cloud - Recommended):');
    console.error('   - Create free account at: https://www.mongodb.com/cloud/atlas');
    console.error('   - Create a free cluster');
    console.error('   - Get connection string and update MONGODB_URI in .env file');
    console.error('   - Example: MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/seed-ecommerce?retryWrites=true&w=majority');
    console.error('\n3. See MONGODB_SETUP.md for detailed instructions\n');
    process.exit(1);
  }
};

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

