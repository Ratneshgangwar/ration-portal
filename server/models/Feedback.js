const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    rationCardNumber: { type: String, required: true, ref: 'User' },
    name: { type: String, required: true },
    type: { type: String, enum: ['feedback', 'complaint'], required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5 },
    status: { type: String, enum: ['pending', 'resolved', 'rejected'], default: 'pending' },
    adminResponse: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Feedback', feedbackSchema);