const mongoose = require('mongoose');

const rationAllocationSchema = new mongoose.Schema({
    allocationId: { type: String, unique: true },
    
    // Officer who allocated
    allocatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Officer', required: true },
    officerName: { type: String },
    
    // Shop receiving allocation
    shopId: { type: String, ref: 'Shop', required: true },
    shopName: { type: String },
    
    // Allocation Details
    allocationDate: { type: Date, default: Date.now },
    month: { type: String, required: true }, // e.g., "April-2024"
    
    commodities: {
        rice: { quantity: Number, distributed: { type: Number, default: 0 } },
        wheat: { quantity: Number, distributed: { type: Number, default: 0 } },
        sugar: { quantity: Number, distributed: { type: Number, default: 0 } },
        kerosene: { quantity: Number, distributed: { type: Number, default: 0 } }
    },
    
    totalQuantity: { type: Number, required: true },
    
    status: { 
        type: String, 
        enum: ['pending', 'in_transit', 'delivered', 'completed'], 
        default: 'pending' 
    },
    
    deliveryDate: Date,
    receivedBy: String,
    
    createdAt: { type: Date, default: Date.now }
});

rationAllocationSchema.pre('save', function(next) {
    if (!this.allocationId) {
        this.allocationId = `ALLOC${Date.now()}${Math.floor(Math.random() * 1000)}`;
    }
    next();
});

module.exports = mongoose.model('RationAllocation', rationAllocationSchema);