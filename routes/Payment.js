const express = require('express');
const payment = require('../controllers/Payment');
const { protect } = require('../controllers/Auth');
const router = express.Router();

router.post(
  '/checkout-session/:appointmentId',
  protect,
  payment.checkoutSession
);
module.exports=router
