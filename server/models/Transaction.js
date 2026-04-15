const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    transactionId: { type: String, unique: true },
    rationCardNumber: { type: String, required: true, ref: 'User' },
    beneficiaryName: { type: String, required: true },
    quantity: { type: Number, required: true },
    shopId: { type: String, required: true },
    shopName: { type: String },
    verificationMethod: { type: String, enum: ['OTP', 'QR', 'MANUAL'], required: true },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
    timestamp: { type: Date, default: Date.now },
    // Blockchain fields
    blockchainRecorded: { type: Boolean, default: false },
    blockIndex: { type: Number },
    blockHash: { type: String },
    previousBlockHash: { type: String }
});

transactionSchema.pre('save', function(next) {
    if (!this.transactionId) {
        this.transactionId = `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`;
    }
    next();
});

module.exports = mongoose.model('Transaction', transactionSchema);