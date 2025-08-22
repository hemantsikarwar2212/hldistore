const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const auth = require('../middleware/authMiddleware');

router.post('/recharge', auth, transactionController.recharge);
router.post('/withdraw', auth, transactionController.withdraw);
router.get('/', auth, transactionController.getTransactions);

module.exports = router;
