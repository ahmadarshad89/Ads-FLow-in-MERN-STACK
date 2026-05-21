const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const userSchema = new mongoose.Schema({
  name:     String,
  email:    String,
  password: String,
  role:     String,
  status:   String,
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

const users = [
  { name: 'Admin User',     email: 'admin@adflow.com',  password: 'password123', role: 'admin',     status: 'active' },
  { name: 'Moderator User', email: 'mod@adflow.com',    password: 'password123', role: 'moderator', status: 'active' },
  { name: 'Test Client',    email: 'client@adflow.com', password: 'password123', role: 'client',    status: 'active' },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  for (const u of users) {
    const exists = await User.findOne({ email: u.email });
    if (exists) {
      await User.deleteOne({ email: u.email });
      console.log(`Deleted old: ${u.email}`);
    }
    const hashed = await bcrypt.hash(u.password, 12);
    await User.create({ ...u, password: hashed });
    console.log(`Created: ${u.email} | role: ${u.role}`);
  }

  console.log('\nAll done!');
  console.log('admin@adflow.com    / password123');
  console.log('mod@adflow.com      / password123');
  console.log('client@adflow.com   / password123');
  process.exit(0);
};

seed().catch(err => {
  console.error(err);
  process.exit(1);
});