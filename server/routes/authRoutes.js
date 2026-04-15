const express = require('express');
const router = express.Router();
const { registerUser, verifyOtp, login, getCurrentUser } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/verify-otp', verifyOtp);
router.post('/login', login);
router.get('/me', protect, getCurrentUser);

module.exports = router;