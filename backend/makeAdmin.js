const mongoose = require('mongoose');
const User = require('./models/User');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ecommerce')
  .then(() => {
    console.log('Connected to MongoDB');
    makeUserAdmin();
  })
  .catch(err => console.error('MongoDB connection error:', err));

async function makeUserAdmin() {
  try {
    // Find the first user and make them admin
    const user = await User.findOne();
    
    if (!user) {
      console.log('No users found. Please create a user first by signing up.');
      process.exit(0);
    }
    
    user.role = 'admin';
    await user.save();
    
    console.log(`✅ User "${user.name}" (${user.email}) is now an admin!`);
    console.log('You can now login with this account and access the admin panel.');
    process.exit(0);
  } catch (error) {
    console.error('Error making user admin:', error);
    process.exit(1);
  }
}
