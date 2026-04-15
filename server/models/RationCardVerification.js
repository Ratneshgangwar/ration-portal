const mongoose = require('mongoose');

const rationCardVerificationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rationCardNumber: { type: String, required: true },
    cardPhoto: { type: String },
    isVerified: { type: Boolean, default: false },
    verifiedBy: { type: String },
    verifiedAt: { type: Date },
    rejectionReason: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RationCardVerification', rationCardVerificationSchema);