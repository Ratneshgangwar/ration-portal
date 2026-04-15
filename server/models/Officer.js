const mongoose = require('mongoose');

const officerSchema = new mongoose.Schema({
    officerId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    designation: { type: String, required: true },
    department: { type: String, required: true },
    district: { type: String, required: true },
    
    // Contact
    mobileNumber: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    
    // Permissions
    permissions: {
        canAllocateRation: { type: Boolean, default: true },
        canApproveShops: { type: Boolean, default: true },
        canViewReports: { type: Boolean, default: true },
        canManageBeneficiaries: { type: Boolean, default: true }
    },
    
    // Statistics
    districtsUnder: [String],
    totalBeneficiaries: { type: Number, default: 0 },
    totalShops: { type: Number, default: 0 },
    
    role: { type: String, default: 'officer' },
    
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Officer', officerSchema);