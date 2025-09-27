const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Purchase coins
router.post('/purchase', async (req, res) => {
  const { userId, usdAmount } = req.body;
  const coinsToAdd = usdAmount * 10;
  try {
    const user = await User.findById(userId);
    user.coins += coinsToAdd;
    await user.save();
    res.json({ coinsAdded: coinsToAdd, newBalance: user.coins });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get coin balance
router.get('/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    res.json({ coinBalance: user.coins });
  } catch (err) {
    res.status(404).json({ error: 'User not found' });
  }
});

module.exports = router;
