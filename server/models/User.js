const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Generate JWT Token
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

// Login for all roles (Beneficiary, Shop Keeper, Admin)
const login = async (req, res) => {
    try {
        const { username, password, role } = req.body;
        
        let user = null;
        
        // Find user based on role and identifier
        if (role === 'beneficiary') {
            user = await User.findOne({ rationCardNumber: username, role: 'beneficiary' });
        } else if (role === 'shop_keeper') {
            user = await User.findOne({ 
                $or: [{ shopCode: username }, { mobileNumber: username }],
                role: 'shop_keeper'
            });
        } else if (role === 'admin') {
            user = await User.findOne({ 
                $or: [{ adminId: username }, { email: username }],
                role: 'admin'
            });
        }
        
        if (!user) {
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid credentials' 
            });
        }
        
        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid credentials' 
            });
        }
        
        // Generate token
        const token = generateToken(user._id, user.role);
        
        // Return role-specific data
        const responseData = {
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                mobileNumber: user.mobileNumber,
                role: user.role,
                isActive: user.isActive
            }
        };
        
        // Add role-specific data
        if (user.role === 'shop_keeper') {
            responseData.user.shopId = user.shopId;
            responseData.user.shopName = user.shopName;
            responseData.user.shopCode = user.shopCode;
        } else if (user.role === 'admin') {
            responseData.user.adminId = user.adminId;
            responseData.user.department = user.department;
            responseData.user.district = user.district;
        } else {
            responseData.user.rationCardNumber = user.rationCardNumber;
        }
        
        res.json(responseData);
        
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get current user
const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { login, getCurrentUser };