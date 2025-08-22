const jwt = require('jsonwebtoken');

exports.signToken = (id, phone) => jwt.sign({ id, phone }, process.env.JWT_SECRET, { expiresIn: '1d' });
exports.verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);
