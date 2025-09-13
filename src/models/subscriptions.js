// src/models/Subscription.js
const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  subscriptionId: { type: Number, required: true, unique: true },  // Excel Subscription Id
  subscriptionType: { type: String, enum: ['monthly', 'yearly', 'weekly'], required: true },
  productId: { type: Number, required: true },                     // reference to Plan/Product Id
  userId: { type: Number, required: true },                        // Excel User Id (or ref to User)
  status: { type: String, enum: ['active', 'cancelled', 'PAUSED'], default: 'active' },

  startDate: { type: Date, required: true },
  lastBilledDate: { type: Date },
  lastRenewedDate: { type: Date },
  terminatedDate: { type: Date },

  graceTime: { type: Number, default: 0 } // Grace period in days
}, { timestamps: true });

module.exports = mongoose.model('Subscription', subscriptionSchema);
