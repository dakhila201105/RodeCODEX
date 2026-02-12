// routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  console.error("❌ JWT_SECRET not found! Check your .env file.");
}
// Register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, age } = req.body;

    if (!username || !email || !password || !age) {
      return res.status(400).json({ error: 'Please fill all fields' });
    }

    const exists = await User.findOne({ $or: [ { username }, { email } ] });
    if (exists) {
      return res.status(400).json({ error: 'Username or email already exists' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashed, age });
    await user.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
// Login
router.post('/login', async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body;
    console.log("👉 Incoming login request:", usernameOrEmail, password);

    if (!usernameOrEmail || !password) {
      return res.status(400).json({ error: 'Please enter username/email and password' });
    }

    const user = await User.findOne({
      $or: [ { username: usernameOrEmail }, { email: usernameOrEmail } ]
    });

    console.log("👉 User found:", user);

    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, user.password);
    console.log("👉 Password match:", match);

    if (!match) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    if (!JWT_SECRET) {
      console.error("❌ JWT_SECRET is missing!");
      return res.status(500).json({ error: 'Server misconfiguration' });
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });

    const userInfo = {
      id: user._id,
      username: user.username,
      email: user.email,
      age: user.age,
      badges: user.badges,
      missions: user.missions
    };

    res.json({ token, user: userInfo });
  } catch (err) {
    console.error('🔥 Login error:', err);
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});


module.exports = router;
