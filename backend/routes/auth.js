const express = require('express');
const router = express.Router();

// Import controller
const authController = require('../controllers/authController');

// (Optional but recommended) auth middleware
const { protect } = require('../middleware/authMiddleware');

// ================= ROUTES =================

// Register
router.post('/register', authController.register);

// Login
router.post('/login', authController.login);

// Get current logged-in user (protected)
router.get('/me', protect, authController.getProfile);

// Logout
router.post('/logout', authController.logout);

module.exports = router;