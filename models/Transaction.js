const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  creatorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  amount: Number,
  platformShare: Number,
  creatorShare: Number,
  type: { type: String, enum: ['gift', 'coin_purchase', 'tip'], required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', TransactionSchema);
