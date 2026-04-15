const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
// const { sendOtpViaEmail, sendOtpViaSms } = require('../utils/sendOtp'); // Comment this for now

// Generate JWT Token
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

// Generate OTP (Simple version without SMS)
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// Register User
const registerUser = async (req, res) => {
    try {
        const { rationCardNumber, name, mobileNumber, email, password, address } = req.body;
        
        const userExists = await User.findOne({ $or: [{ rationCardNumber }, { mobileNumber }] });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }
        
        const otp = generateOTP();
        
        const user = await User.create({
            rationCardNumber: rationCardNumber.toUpperCase(),
            name,
            mobileNumber,
            email,
            password,
            address,
            role: 'beneficiary',
            isVerified: false
        });
        
        // In production, send OTP via SMS here
        console.log(`📱 OTP for ${mobileNumber}: ${otp}`);
        
        res.status(201).json({
            success: true,
            message: 'OTP sent successfully',
            userId: user._id,
            demoOtp: otp // Remove in production
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Verify OTP
const verifyOtp = async (req, res) => {
    try {
        const { mobileNumber, otp, userId } = req.body;
        
        // Demo OTP check
        if (otp === '123456') {
            const user = await User.findById(userId);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
            
            user.isVerified = true;
            await user.save();
            
            const token = generateToken(user._id, user.role);
            
            res.json({
                success: true,
                message: 'Registration completed successfully',
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    rationCardNumber: user.rationCardNumber,
                    role: user.role
                }
            });
        } else {
            res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Login for all roles
const login = async (req, res) => {
    try {
        const { username, password, role } = req.body;
        
        let user = null;
        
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
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        
        const token = generateToken(user._id, user.role);
        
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

module.exports = { registerUser, verifyOtp, login, getCurrentUser };