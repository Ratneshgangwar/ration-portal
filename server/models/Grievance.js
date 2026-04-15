const mongoose = require('mongoose');

const grievanceSchema = new mongoose.Schema({
    ticketId: { type: String, unique: true },
    
    // Complainant Details
    rationCardNumber: { type: String, required: true },
    complainantName: { type: String, required: true },
    mobileNumber: { type: String, required: true },
    
    // Grievance Details
    category: { 
        type: String, 
        enum: ['ration_not_received', 'incorrect_quantity', 'shop_behavior', 'technical_issue', 'other'],
        required: true 
    },
    subject: { type: String, required: true },
    description: { type: String, required: true },
    attachment: { type: String }, // Image/PDF URL
    
    // Tracking
    status: { 
        type: String, 
        enum: ['pending', 'assigned', 'in_progress', 'resolved', 'rejected', 'closed'],
        default: 'pending' 
    },
    priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
    
    // Officer Response
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Officer' },
    officerRemarks: { type: String },
    resolution: { type: String },
    resolvedAt: { type: Date },
    
    // Feedback
    satisfactionRating: { type: Number, min: 1, max: 5 },
    feedback: { type: String },
    
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

grievanceSchema.pre('save', function(next) {
    if (!this.ticketId) {
        this.ticketId = `GRV${Date.now()}${Math.floor(Math.random() * 1000)}`;
    }
    next();
});

module.exports = mongoose.model('Grievance', grievanceSchema);