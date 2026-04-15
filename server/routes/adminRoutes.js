const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getAdminStats,
    getAllUsers,
    createUser,
    updateUserStatus
} = require('../controllers/adminController');

// Simple version for testing
router.get('/stats', protect, authorize('admin'), (req, res) => {
    res.json({ success: true, stats: { message: 'Admin stats endpoint working' } });
});

router.get('/users', protect, authorize('admin'), (req, res) => {
    res.json({ success: true, data: [] });
});

router.post('/users', protect, authorize('admin'), (req, res) => {
    res.json({ success: true, message: 'User creation endpoint' });
});

router.put('/users/status', protect, authorize('admin'), (req, res) => {
    res.json({ success: true, message: 'Status update endpoint' });
});

module.exports = router;