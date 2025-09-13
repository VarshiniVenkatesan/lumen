const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  productId: { type: Number, required: true, unique: true },   // Plan ID from dataset
  name: { type: String, required: true },                     // Plan name
  price: { type: Number, required: true },                    // Plan price
  autoRenewAllowed: {                                         // Enum instead of Boolean
    type: String,
    enum: ['Yes', 'No'],
    default: 'Yes'
  },
  status: { 
    type: String, 
    enum: ['Active', 'Inactive'], 
    default: 'Active' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Plan', planSchema);
