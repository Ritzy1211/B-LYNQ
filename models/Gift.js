const mongoose = require('mongoose');

const GiftSchema = new mongoose.Schema({
  name: String,
  value: Number,
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  sentAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Gift', GiftSchema);
