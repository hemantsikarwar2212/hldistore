const Investment = require('../models/Investment');
const Plan = require('../models/Plan');

exports.invest = async (req, res) => {
  const { planId } = req.body;
  const plan = await Plan.findById(planId);
  if (!plan) return res.status(404).json({ message: 'Plan not found' });
  const investment = new Investment({
    user: req.user,
    plan: plan._id,
    daysRemaining: plan.days,
    dailyProfit: plan.dailyProfit,
    totalProfit: plan.totalProfit
  });
  await investment.save();
  res.status(201).json(investment);
};

exports.getInvestments = async (req, res) => {
  const investments = await Investment.find({ user: req.user }).populate('plan');
  res.json(investments);
};
