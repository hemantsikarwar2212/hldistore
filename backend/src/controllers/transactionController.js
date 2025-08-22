const Transaction = require('../models/Transaction');
const User = require('../models/User');

exports.recharge = async (req, res) => {
  const { amount } = req.body;
  const user = await User.findById(req.user);
  user.balance += amount;
  await user.save();
  const transaction = new Transaction({ user: req.user, type: 'recharge', amount, status: 'approved' });
  await transaction.save();
  res.status(201).json(transaction);
};

exports.withdraw = async (req, res) => {
  const { amount } = req.body;
  const user = await User.findById(req.user);
  if (user.balance < amount) return res.status(400).json({ message: 'Insufficient balance' });
  user.balance -= amount;
  await user.save();
  const transaction = new Transaction({ user: req.user, type: 'withdraw', amount, status: 'pending' });
  await transaction.save();
  res.status(201).json(transaction);
};

exports.getTransactions = async (req, res) => {
  const transactions = await Transaction.find({ user: req.user });
  res.json(transactions);
};
