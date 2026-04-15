const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { updateProfilePhoto, getProfile } = require('../controllers/profileController');
const { generateAadhaarOTP, verifyAadhaarOTP, getAadhaarStatus } = require('../controllers/aadhaarController');

router.get('/profile', protect, getProfile);
router.put('/profile-photo', protect, updateProfilePhoto);
router.post('/aadhaar/generate-otp', protect, generateAadhaarOTP);
router.post('/aadhaar/verify-otp', protect, verifyAadhaarOTP);
router.get('/aadhaar/status', protect, getAadhaarStatus);

module.exports = router;