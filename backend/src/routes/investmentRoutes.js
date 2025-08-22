const express = require('express');
const router = express.Router();
const investmentController = require('../controllers/investmentController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, investmentController.invest);
router.get('/', auth, investmentController.getInvestments);

module.exports = router;
