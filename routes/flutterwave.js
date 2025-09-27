const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();
const User = require('../models/User');

// Initiate Flutterwave payment
router.post('/initiate', async (req, res) => {
  const { amount, email, name, tx_ref } = req.body;
  try {
    const response = await axios.post('https://api.flutterwave.com/v3/payments', {
      tx_ref,
      amount,
      currency: 'USD',
      redirect_url: 'http://localhost:3000/payment-success',
      customer: { email, name },
      payment_options: 'card',
      customizations: { title: 'B-LYNQ Coin Purchase', description: 'Buy coins on B-LYNQ' }
    }, {
      headers: { Authorization: `Bearer ${process.env.FLW_SECRET}` }
    });
    res.json(response.data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Webhook for payment confirmation
router.post('/webhook', async (req, res) => {
  try {
    const event = req.body;
    // Flutterwave sends payment status in event.data.status
    if (event.data && event.data.status === 'successful') {
      const email = event.data.customer.email;
      const amount = event.data.amount;
      // Find user by email
      const user = await User.findOne({ email });
      if (user) {
        const coinsToAdd = amount * 10;
        user.coins += coinsToAdd;
        await user.save();
      }
    }
    res.sendStatus(200);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
