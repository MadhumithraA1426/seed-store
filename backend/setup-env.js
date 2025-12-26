const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
const envContent = `PORT=5000
MONGODB_URI=mongodb://localhost:27017/seed-ecommerce
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
`;

if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('\n⚠️  IMPORTANT: Update MONGODB_URI in .env file:');
  console.log('   Option 1 (Fastest): Use MongoDB Atlas (Cloud)');
  console.log('   1. Go to: https://www.mongodb.com/cloud/atlas');
  console.log('   2. Create free account and cluster');
  console.log('   3. Get connection string');
  console.log('   4. Replace MONGODB_URI in .env with your Atlas connection string');
  console.log('\n   Option 2: Install local MongoDB');
  console.log('   1. Download from: https://www.mongodb.com/try/download/community');
  console.log('   2. Install and start service: net start MongoDB');
} else {
  console.log('✅ .env file already exists!');
}



