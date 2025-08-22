const User = require('../models/User');

exports.getUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ phone: user.phone, balance: user.balance, createdAt: user.createdAt });
};
