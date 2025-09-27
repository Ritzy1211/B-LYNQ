const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/blynq', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

app.get('/', (req, res) => res.send('B-LYNQ API Running'));

// Import and use routes
const usersRouter = require('./routes/users');
const coinsRouter = require('./routes/coins');
const transactionsRouter = require('./routes/transactions');
const authRouter = require('./routes/auth');
const flutterwaveRouter = require('./routes/flutterwave');

app.use('/api/users', usersRouter);
app.use('/api/coins', coinsRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api/auth', authRouter);
// Comment out Stripe payments for now since you are using Flutterwave
// const paymentsRouter = require('./routes/payments');
// app.use('/api/payments', paymentsRouter);
app.use('/api/flutterwave', flutterwaveRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
