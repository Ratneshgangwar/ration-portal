const mongoose = require('mongoose');

const shopSchema = new mongoose.Schema({
    shopId: { type: String, required: true, unique: true },
    shopName: { type: String, required: true },
    shopCode: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String, required: true },
    
    // Shop Keeper Details
    ownerName: { type: String, required: true },
    mobileNumber: { type: String, required: true, unique: true },
    email: { type: String },
    password: { type: String, required: true },
    
    // Inventory
    currentStock: {
        rice: { type: Number, default: 0 },
        wheat: { type: Number, default: 0 },
        sugar: { type: Number, default: 0 },
        kerosene: { type: Number, default: 0 }
    },
    
    // Statistics
    totalBeneficiariesServed: { type: Number, default: 0 },
    totalQuantityDistributed: { type: Number, default: 0 },
    todayDistributions: { type: Number, default: 0 },
    
    // Status
    isActive: { type: Boolean, default: true },
    role: { type: String, default: 'shop_keeper' },
    
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Shop', shopSchema);