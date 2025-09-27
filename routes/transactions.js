const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const User = require('../models/User');

// Record a transaction
router.post('/record', async (req, res) => {
  const { creatorId, amount, type } = req.body;
  const platformShare = amount * 0.55;
  const creatorShare = amount * 0.45;
  try {
    const transaction = new Transaction({ creatorId, amount, platformShare, creatorShare, type });
    await transaction.save();
    // Update creator earnings
    const user = await User.findById(creatorId);
    user.earnings += creatorShare;
    await user.save();
    res.json(transaction);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get creator earnings
router.get('/earnings/:creatorId', async (req, res) => {
  try {
    const user = await User.findById(req.params.creatorId);
    res.json({ totalEarnings: user.earnings });
  } catch (err) {
    res.status(404).json({ error: 'User not found' });
  }
});

module.exports = router;
