const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET || 'sk_test_123');

router.post('/create-checkout-session', async (req, res) => {
  try {
    const { amount } = req.body;
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'usd',
          product_data: { name: 'B-LYNQ Coins' },
          unit_amount: amount * 100,
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: 'http://localhost:3000/success',
      cancel_url: 'http://localhost:3000/cancel',
    });
    res.json({ id: session.id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
