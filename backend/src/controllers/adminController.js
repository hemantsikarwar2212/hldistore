const User = require('../models/User');
const Transaction = require('../models/Transaction');

exports.listUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.approveWithdrawal = async (req, res) => {
  const { id } = req.params;
  const tx = await Transaction.findById(id);
  if (!tx || tx.type !== 'withdraw') return res.status(404).json({ message: 'Withdrawal not found' });
  tx.status = 'approved';
  await tx.save();
  res.json(tx);
};
