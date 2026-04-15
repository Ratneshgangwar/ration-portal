const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
    mobileNumber: String,
    email: String,
    otp: String,
    purpose: {
        type: String,
        enum: ['registration', 'login', 'ration_collection']
    },
    expiresAt: {
        type: Date,
        default: () => new Date(+new Date() + 5*60000) // 5 minutes
    },
    isUsed: {
        type: Boolean,
        default: false
    }
});

// Auto remove expired OTPs
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Otp', otpSchema);