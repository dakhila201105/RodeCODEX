// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const path = require('path');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Test route
app.get('/test', (req, res) => {
  res.send('Server is up!');
});

// Fix mongoose strictQuery deprecation warning
mongoose.set('strictQuery', false);

// MongoDB Atlas connection string with actual database name
const mongoUri = process.env.MONGO_URI || 'mongodb+srv://ugs23078aidsakhila:Pooja2177@cluster0.c9duc.mongodb.net/userdata?retryWrites=true&w=majority&appName=Cluster0';

// Connect to MongoDB Atlas
mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✅ Connected to MongoDB Atlas successfully');
  console.log('📊 Database: userdata');
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  console.log('⚠️  Continuing without database connection...');
});

// MongoDB connection event listeners
mongoose.connection.on('connected', () => {
  console.log('🟢 Mongoose connected to MongoDB Atlas');
});

mongoose.connection.on('error', (err) => {
  console.error('🔴 Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('🟡 Mongoose disconnected from MongoDB Atlas');
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

// Serve static frontend files (for production)

app.use(express.static(path.join(__dirname, 'public')));
// Catch-all route to serve index.html for frontend routing (for production)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const port = process.env.PORT || 5001;
app.listen(port, () => {
  console.log(`🚀 Backend server running on port ${port}`);
  console.log(`🌐 Test endpoint: http://localhost:${port}/test`);
});
