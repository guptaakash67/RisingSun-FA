// models/Payment.js
import mongoose from "mongoose";
// import { User } from "./user-model";

const PaymentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  email: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending',
  },
  transactionId: {
    type: String,
  },
  providerPaymentId: {
    type: String,
  },
  purpose: {
    type: String,
    enum: ['admission', 'donation'],
    required: true,
  },
  admissionDetails: {
    type: mongoose.Schema.Types.Mixed,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const payment = mongoose.model('Payment', PaymentSchema);

export default payment
