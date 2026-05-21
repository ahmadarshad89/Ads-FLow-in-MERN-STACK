const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  ad_id:           { type: mongoose.Schema.Types.ObjectId, ref: 'Ad', required: true },
  user_id:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount:          { type: Number, required: true },
  method:          { type: String, required: true },
  transaction_ref: { type: String, required: true, unique: true },
  sender_name:     String,
  screenshot_url:  String,
  status:          { type: String, enum: ['pending','verified','rejected'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);