// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/database');
const authRoutes = require('./routes/authRoutes');

// Initialize Express app
const app = express();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Database connection test and table sync
sequelize.authenticate()
  .then(() => {
    console.log('✅ Database connection has been established successfully.');
    // Sync all models with the database
    return sequelize.sync({ alter: true }); // Use { force: true } to drop and recreate tables
  })
  .then(() => {
    console.log('✅ All models were synchronized successfully.');
  })
  .catch(err => {
    console.error('❌ Unable to connect to the database:', err);
  });

// API Routes
app.use('/api/auth', authRoutes);

// Simple root route
app.get('/', (req, res) => {
  res.send('Padharo-India Backend API is running...');
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});