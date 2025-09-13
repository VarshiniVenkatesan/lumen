const mongoose = require('mongoose');

const subscriptionLogSchema = new mongoose.Schema({
  subscriptionId: { type: Number, required: true }, // Refers to subscription table
  currentStatus: { 
    type: String, 
    enum: ['initialized', 'active', 'paused', 'cancelled'], 
    required: true 
  },
  nextStatus: { 
    type: String, 
    enum: ['initialized', 'active', 'paused', 'cancelled'], 
    required: true 
  },
  action: { 
    type: String, 
    enum: ['renew', 'billing_success', 'renew_failed', 'purchase'], 
    required: true 
  },
  actionDate: { type: Date, required: true } // When the action occurred
}, { timestamps: true });

module.exports = mongoose.model('SubscriptionLog', subscriptionLogSchema);
