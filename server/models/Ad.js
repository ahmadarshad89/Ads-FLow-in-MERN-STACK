const mongoose = require('mongoose');

const adSchema = new mongoose.Schema({
  user_id:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  package_id:  { type: mongoose.Schema.Types.ObjectId, ref: 'Package' },
  category_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  title:       { type: String, required: true },
  slug:        { type: String, unique: true },
  description: { type: String, required: true },
  price:       Number,
  media_url:   String,
  status: {
    type: String,
    enum: ['draft','submitted','under_review','payment_pending',
           'payment_submitted','payment_verified','scheduled',
           'published','expired','rejected'],
    default: 'draft',
  },
  publish_at: Date,
  expire_at:  Date,
  rank_score: { type: Number, default: 0 },
  admin_boost:{ type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Ad', adSchema);