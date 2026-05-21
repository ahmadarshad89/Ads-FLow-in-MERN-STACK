const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  duration_days: { type: Number, required: true },
  weight:        { type: Number, default: 1 },
  is_featured:   { type: Boolean, default: false },
  price:         { type: Number, required: true },
  description:   String,
  is_active:     { type: Boolean, default: true },
});

module.exports = mongoose.model('Package', packageSchema);