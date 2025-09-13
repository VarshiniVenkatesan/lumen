// src/models/analytics.js
const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  newSubscriptions: { type: Number, default: 0 },       // Total new subscriptions
  newTrials: { type: Number, default: 0 },              // New trial accounts
  reactivations: { type: Number, default: 0 },          // Reactivated users
  netSpendThisMonth: { type: Number, default: 0 },      // Expenses this month
  netIncomeThisMonth: { type: Number, default: 0 },     // Income this month
  monthlyProgress: { type: Number, default: 0 },        // % progress
  monthlyRecurringRevenue: { type: Number, default: 0 },// MRR (e.g., Rs 120,544)
  targetRevenue: { type: Number, default: 0 },          // Revenue target (e.g., Rs 180,000)
  overallProfitPercentage: { type: Number, default: 0 },// Profit % (e.g., 3.5%)
  history: [
    {
      message: { type: String },                        // Event description
      timestamp: { type: Date, default: Date.now }      // When it happened
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Analytics', analyticsSchema);
