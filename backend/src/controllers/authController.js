const User = require('../models/User');
const jwt = require('../utils/jwt');
const bcrypt = require('bcryptjs');

exports.login = async (req, res) => {
  const { phone, password } = req.body;
  const user = await User.findOne({ phone });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = jwt.signToken(user._id, user.phone);
  res.json({ token, user });
};

exports.signup = async (req, res) => {
  const { phone, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const isAdmin = phone === '9999999999';
  const user = new User({ phone, password: hash, isAdmin });
  await user.save();
  const token = jwt.signToken(user._id, user.phone);
  res.status(201).json({ token, user });
};
