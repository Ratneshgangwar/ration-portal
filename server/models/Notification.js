const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['info', 'success', 'warning', 'alert'], default: 'info' },
    
    // Target users
    targetRole: { type: String, enum: ['beneficiary', 'shop_keeper', 'officer', 'all'], default: 'all' },
    targetUsers: [{ type: String }], // Specific user IDs
    
    // Additional data
    actionUrl: { type: String },
    metadata: { type: Object },
    
    isRead: { type: Boolean, default: false },
    isSent: { type: Boolean, default: false },
    
    scheduledFor: { type: Date },
    expiresAt: { type: Date },
    
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notification', notificationSchema);