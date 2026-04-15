const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Feedback = require('../models/Feedback');
const bcrypt = require('bcryptjs');

// Get User Profile
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        res.json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update User Profile
const updateProfile = async (req, res) => {
    try {
        const { name, mobileNumber, email, address } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { name, mobileNumber, email, address },
            { new: true, runValidators: true }
        ).select('-password');
        
        res.json({ success: true, data: user, message: 'Profile updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Change Password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await User.findById(req.user.id);
        
        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Current password is incorrect' });
        }
        
        user.password = newPassword;
        await user.save();
        
        res.json({ success: true, message: 'Password changed successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Dashboard Data
const getDashboardData = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const transactions = await Transaction.find({ rationCardNumber: user.rationCardNumber })
            .sort({ timestamp: -1 })
            .limit(10);
        
        const stats = {
            monthlyEntitlement: user.monthlyEntitlement,
            distributedThisMonth: user.distributedThisMonth,
            remaining: user.monthlyEntitlement - user.distributedThisMonth,
            familyMembers: user.familyMembers,
            cardType: user.cardType
        };
        
        res.json({ success: true, user, stats, transactions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Notifications
const getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({
            $or: [
                { isGlobal: true },
                { targetUsers: req.user.rationCardNumber }
            ],
            expiresAt: { $gte: new Date() }
        }).sort({ createdAt: -1 });
        
        res.json({ success: true, data: notifications });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Submit Feedback
const submitFeedback = async (req, res) => {
    try {
        const { type, subject, message, rating } = req.body;
        const user = await User.findById(req.user.id);
        
        const feedback = new Feedback({
            rationCardNumber: user.rationCardNumber,
            name: user.name,
            type,
            subject,
            message,
            rating: rating || null
        });
        
        await feedback.save();
        res.json({ success: true, message: 'Feedback submitted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Feedback History
const getFeedbackHistory = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const feedbacks = await Feedback.find({ rationCardNumber: user.rationCardNumber })
            .sort({ createdAt: -1 });
        
        res.json({ success: true, data: feedbacks });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Download E-Ration Card Data
const getRationCardData = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        const familyMembers = await FamilyMember.find({ rationCardNumber: user.rationCardNumber });
        
        res.json({ 
            success: true, 
            data: {
                user,
                familyMembers,
                issueDate: user.createdAt,
                validUpto: user.validUpto
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getProfile,
    updateProfile,
    changePassword,
    getDashboardData,
    getNotifications,
    submitFeedback,
    getFeedbackHistory,
    getRationCardData
};