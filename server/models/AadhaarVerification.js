const mongoose = require('mongoose');

const aadhaarVerificationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rationCardNumber: { type: String, required: true },
    aadhaarNumber: { type: String, required: true },
    otp: { type: String },
    otpGeneratedAt: { type: Date },
    otpExpiresAt: { type: Date },
    isVerified: { type: Boolean, default: false },
    verificationMethod: { type: String, enum: ['OTP', 'BIO', 'MANUAL'], default: 'OTP' },
    verifiedAt: { type: Date },
    attempts: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AadhaarVerification', aadhaarVerificationSchema);