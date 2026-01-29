const express = require('express');
const router = express.Router();
const controller = require('../controllers/proxyController');

router.use('/token', controller.tokenService);
router.use('/loyalty', controller.loyaltyService);
router.use('/survey', controller.surveyService);

module.exports = router;
