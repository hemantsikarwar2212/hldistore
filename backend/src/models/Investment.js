const mongoose = require('mongoose');

const InvestmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan' },
  startDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['active', 'completed'], default: 'active' },
  daysRemaining: Number,
  dailyProfit: Number,
  totalProfit: Number,
});

module.exports = mongoose.model('Investment', InvestmentSchema);
