const mongoose = require('mongoose');

const distributionSchema = new mongoose.Schema({
    distributionId: { type: String, unique: true },
    
    // Beneficiary Details
    rationCardNumber: { type: String, ref: 'User', required: true },
    beneficiaryName: { type: String, required: true },
    
    // Shop Details
    shopId: { type: String, ref: 'Shop', required: true },
    shopName: { type: String },
    distributedBy: { type: String }, // Shop keeper name
    
    // Distribution Details
    distributionDate: { type: Date, default: Date.now },
    month: { type: String, required: true },
    
    commodities: {
        rice: { quantity: Number, price: Number },
        wheat: { quantity: Number, price: Number },
        sugar: { quantity: Number, price: Number }
    },
    
    totalQuantity: { type: Number, required: true },
    totalAmount: { type: Number },
    
    verificationMethod: { type: String, enum: ['OTP', 'QR', 'MANUAL'], required: true },
    otpUsed: { type: String },
    
    // Tracking
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
    
    // Blockchain
    blockchainRecorded: { type: Boolean, default: false },
    blockHash: { type: String },
    
    createdAt: { type: Date, default: Date.now }
});

distributionSchema.pre('save', function(next) {
    if (!this.distributionId) {
        this.distributionId = `DIST${Date.now()}${Math.floor(Math.random() * 1000)}`;
    }
    next();
});

module.exports = mongoose.model('Distribution', distributionSchema);