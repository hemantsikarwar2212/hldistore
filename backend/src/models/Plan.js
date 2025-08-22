const mongoose = require('mongoose');

const PlanSchema = new mongoose.Schema({
  name: String,
  price: Number,
  days: Number,
  dailyProfit: Number,
  totalProfit: Number,
  type: { type: String, enum: ['Day', 'VIP'] },
});

module.exports = mongoose.model('Plan', PlanSchema);
