import { createHmac, timingSafeEqual } from 'node:crypto';
import mongoose from 'mongoose';
import Razorpay from 'razorpay';
import Payment from '../models/payment.model.js';
import { User } from '../models/user-model.js';
import { Admission } from '../models/admission-model.js';

const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;
const ADMISSION_AMOUNT_PAISE = 100000;

const razorpay = razorpayKeyId && razorpayKeySecret
  ? new Razorpay({
    key_id: razorpayKeyId,
    key_secret: razorpayKeySecret,
  })
  : null;

async function createOrder({ email, amount, purpose, userId, admissionDetails }) {
  if (!razorpay) {
    throw new Error('Razorpay API credentials are required for API checkout.');
  }

  const payment = await Payment.create({
    userId,
    email,
    amount,
    purpose,
    admissionDetails,
    status: 'pending',
  });

  try {
    const order = await razorpay.orders.create({
      amount,
      currency: 'INR',
      receipt: payment._id.toString(),
      notes: {
        paymentId: payment._id.toString(),
        purpose,
      },
    });

    payment.transactionId = order.id;
    await payment.save();

    return {
      orderId: order.id,
      paymentId: payment._id,
      keyId: razorpayKeyId,
      amount: order.amount,
      currency: order.currency,
    };
  } catch (error) {
    payment.status = 'failed';
    await payment.save();
    throw error;
  }
}

export async function createAdmissionOrder(req, res, next) {
  if (!razorpay) {
    return res.status(503).json({ message: 'Razorpay API checkout is not configured.' });
  }

  const { email, admissionDetails } = req.body;

  if (
    typeof email !== 'string' ||
    !email.includes('@') ||
    !admissionDetails ||
    typeof admissionDetails.name !== 'string' ||
    !admissionDetails.name.trim() ||
    !admissionDetails.dateOfBirth ||
    !['Male', 'Female'].includes(admissionDetails.gender) ||
    !['Striker', 'Defender', 'Midfielder', 'Goalkeeper'].includes(admissionDetails.role)
  ) {
    return res.status(400).json({ message: 'Valid email and admission details are required.' });
  }

  const dateOfBirth = new Date(admissionDetails.dateOfBirth);
  if (Number.isNaN(dateOfBirth.getTime())) {
    return res.status(400).json({ message: 'A valid date of birth is required.' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const order = await createOrder({
      email: user.email,
      userId: user._id,
      amount: ADMISSION_AMOUNT_PAISE,
      purpose: 'admission',
      admissionDetails: {
        name: admissionDetails.name.trim(),
        dateOfBirth,
        gender: admissionDetails.gender,
        role: admissionDetails.role,
        mode: 'Online',
      },
    });

    return res.status(201).json(order);
  } catch (error) {
    return next(error);
  }
}

export async function createDonationOrder(req, res, next) {
  if (!razorpay) {
    return res.status(503).json({ message: 'Razorpay API checkout is not configured.' });
  }

  const { email, amount } = req.body;
  const donationAmount = Number(amount);

  if (
    typeof email !== 'string' ||
    !email.includes('@') ||
    !Number.isSafeInteger(donationAmount) ||
    donationAmount < 1
  ) {
    return res.status(400).json({ message: 'Enter a valid email and a donation amount of at least ₹1.' });
  }

  try {
    const user = await User.findOne({ email }).select('_id');
    const order = await createOrder({
      email,
      userId: user?._id,
      amount: donationAmount * 100,
      purpose: 'donation',
    });

    return res.status(201).json(order);
  } catch (error) {
    return next(error);
  }
}

export async function confirmPayment(req, res, next) {
  if (!razorpayKeySecret) {
    return res.status(503).json({ message: 'Razorpay API checkout is not configured.' });
  }

  const {
    paymentId,
    razorpay_order_id: orderId,
    razorpay_payment_id: providerPaymentId,
    razorpay_signature: signature,
  } = req.body;

  if (
    !mongoose.isValidObjectId(paymentId) ||
    typeof orderId !== 'string' ||
    typeof providerPaymentId !== 'string' ||
    typeof signature !== 'string'
  ) {
    return res.status(400).json({ message: 'Valid Razorpay payment details are required.' });
  }

  try {
    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({ message: 'Payment record not found.' });
    }

    if (payment.transactionId !== orderId) {
      return res.status(400).json({ message: 'Razorpay order does not match this payment.' });
    }

    const expectedSignature = createHmac('sha256', razorpayKeySecret)
      .update(`${orderId}|${providerPaymentId}`)
      .digest();
    const providedSignature = Buffer.from(signature, 'hex');

    if (
      providedSignature.length !== expectedSignature.length ||
      !timingSafeEqual(providedSignature, expectedSignature)
    ) {
      return res.status(400).json({ message: 'Razorpay payment signature is invalid.' });
    }

    if (payment.status === 'completed') {
      if (payment.providerPaymentId !== providerPaymentId) {
        return res.status(409).json({ message: 'This payment has already been completed.' });
      }
      return res.status(200).json({ message: 'Payment already verified.' });
    }

    if (payment.purpose === 'admission') {
      const existingAdmission = await Admission.findOne({ payment: payment._id });
      if (!existingAdmission) {
        await Admission.create({
          ...payment.admissionDetails,
          payment: payment._id,
          dateOfAdmission: new Date(),
        });
      }
    }

    payment.status = 'completed';
    payment.providerPaymentId = providerPaymentId;
    await payment.save();

    return res.status(200).json({ message: 'Payment verified successfully.' });
  } catch (error) {
    return next(error);
  }
}
