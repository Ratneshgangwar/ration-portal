const User = require('../models/User');
const AadhaarVerification = require('../models/AadhaarVerification');

// Generate OTP for Aadhaar Verification
const generateAadhaarOTP = async (req, res) => {
    try {
        const { aadhaarNumber } = req.body;
        const userId = req.user.id;
        
        // Validate Aadhaar format (12 digits)
        if (!/^\d{12}$/.test(aadhaarNumber)) {
            return res.status(400).json({ success: false, message: 'Invalid Aadhaar number. Must be 12 digits.' });
        }
        
        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = new Date(Date.now() + 5 * 60000); // 5 minutes expiry
        
        // Save or update verification record
        await AadhaarVerification.findOneAndUpdate(
            { userId, aadhaarNumber },
            { 
                otp, 
                otpGeneratedAt: new Date(),
                otpExpiresAt: expiresAt,
                attempts: 0
            },
            { upsert: true, new: true }
        );
        
        // In production, send OTP via SMS here
        console.log(`OTP for ${aadhaarNumber}: ${otp}`);
        
        res.json({ 
            success: true, 
            message: 'OTP sent successfully',
            demoOtp: otp // Remove in production
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Verify Aadhaar OTP
const verifyAadhaarOTP = async (req, res) => {
    try {
        const { aadhaarNumber, otp } = req.body;
        const userId = req.user.id;
        
        const verification = await AadhaarVerification.findOne({ userId, aadhaarNumber });
        
        if (!verification) {
            return res.status(400).json({ success: false, message: 'No verification request found' });
        }
        
        if (verification.otp !== otp) {
            verification.attempts += 1;
            await verification.save();
            return res.status(400).json({ success: false, message: 'Invalid OTP' });
        }
        
        if (new Date() > verification.otpExpiresAt) {
            return res.status(400).json({ success: false, message: 'OTP has expired' });
        }
        
        // Update user with verified Aadhaar
        await User.findByIdAndUpdate(userId, {
            aadhaarNumber,
            isAadhaarVerified: true,
            aadhaarVerifiedAt: new Date(),
            aadhaarVerificationMethod: 'OTP'
        });
        
        verification.isVerified = true;
        verification.verifiedAt = new Date();
        await verification.save();
        
        res.json({ success: true, message: 'Aadhaar verified successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Aadhaar Verification Status
const getAadhaarStatus = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('aadhaarNumber isAadhaarVerified aadhaarVerifiedAt');
        res.json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    generateAadhaarOTP,
    verifyAadhaarOTP,
    getAadhaarStatus
};