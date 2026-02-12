// routes/user.js
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

// Middleware to check token
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token provided' });
  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token missing' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token invalid' });
  }
}

// Get current user info
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch (err) {
    console.error('User fetch error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update badges
router.post('/badge', authMiddleware, async (req, res) => {
  try {
    const { badgeName } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (!user.badges.includes(badgeName)) {
      user.badges.push(badgeName);
      await user.save();
    }
    res.json({ badges: user.badges });
  } catch (err) {
    console.error('Badge update error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update mission
router.post('/mission', authMiddleware, async (req, res) => {
  try {
    const { missionId, status } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const missionIndex = user.missions.findIndex(m => m.missionId === missionId);
    if (missionIndex >= 0) {
      // update existing
      user.missions[missionIndex].status = status;
    } else {
      // add new mission
      user.missions.push({ missionId, status });
    }
    await user.save();
    res.json({ missions: user.missions });
  } catch (err) {
    console.error('Mission update error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
