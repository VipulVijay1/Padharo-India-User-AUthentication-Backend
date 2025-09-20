// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected route example
router.get('/profile', protect, (req, res) => {
  // Because of the 'protect' middleware, we have access to req.user
  res.status(200).json({
    message: "Welcome to your profile!",
    user: req.user
  });
});

module.exports = router;