const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/authMiddleware');

// Simple admin check middleware
const adminCheck = (req, res, next) => {
  if (req.userPhone === '9999999999') return next();
  res.status(403).json({ message: 'Admin only' });
};

router.get('/users', auth, adminCheck, adminController.listUsers);
router.post('/approve-withdrawal/:id', auth, adminCheck, adminController.approveWithdrawal);

module.exports = router;
