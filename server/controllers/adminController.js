const User = require('../models/User');
const Distribution = require('../models/Distribution');
const Shop = require('../models/Shop');

// Get Admin Dashboard Stats
const getAdminStats = async (req, res) => {
    try {
        const totalBeneficiaries = await User.countDocuments({ role: 'beneficiary' });
        const totalShops = await User.countDocuments({ role: 'shop_keeper' });
        const totalAdmins = await User.countDocuments({ role: 'admin' });
        const totalDistributions = await Distribution.countDocuments();
        
        const recentDistributions = await Distribution.find()
            .sort({ createdAt: -1 })
            .limit(10);
        
        res.json({
            success: true,
            stats: {
                totalBeneficiaries,
                totalShops,
                totalAdmins,
                totalDistributions
            },
            recentDistributions
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Users
const getAllUsers = async (req, res) => {
    try {
        const { role, page = 1, limit = 10 } = req.query;
        const query = role ? { role } : {};
        
        const users = await User.find(query)
            .select('-password')
            .limit(limit * 1)
            .skip((page - 1) * limit);
        
        const total = await User.countDocuments(query);
        
        res.json({
            success: true,
            data: users,
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit)
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Create New User (Admin only)
const createUser = async (req, res) => {
    try {
        const { name, mobileNumber, email, password, role, ...roleSpecificData } = req.body;
        
        const userExists = await User.findOne({ $or: [{ mobileNumber }, { email }] });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }
        
        const userData = {
            name,
            mobileNumber,
            email,
            password,
            role
        };
        
        // Add role-specific fields
        if (role === 'shop_keeper') {
            userData.shopId = roleSpecificData.shopId;
            userData.shopName = roleSpecificData.shopName;
            userData.shopCode = roleSpecificData.shopCode;
        } else if (role === 'admin') {
            userData.adminId = roleSpecificData.adminId;
            userData.department = roleSpecificData.department;
            userData.district = roleSpecificData.district;
        } else {
            userData.rationCardNumber = roleSpecificData.rationCardNumber;
        }
        
        const user = await User.create(userData);
        
        res.status(201).json({
            success: true,
            message: `${role} created successfully`,
            data: { id: user._id, name: user.name, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update User Status (Activate/Deactivate)
const updateUserStatus = async (req, res) => {
    try {
        const { userId, isActive } = req.body;
        const user = await User.findByIdAndUpdate(userId, { isActive }, { new: true });
        
        res.json({
            success: true,
            message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
            data: user
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getAdminStats,
    getAllUsers,
    createUser,
    updateUserStatus
};