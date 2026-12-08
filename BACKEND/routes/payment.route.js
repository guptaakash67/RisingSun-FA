import express from 'express';
import {
  createAdmissionOrder,
  createDonationOrder,
  confirmPayment,
} from '../controllers/payment.controller.js';
const router = express.Router();

router.post('/create-order', createAdmissionOrder);
router.post('/donations/create-order', createDonationOrder);
router.post('/confirm-payment', confirmPayment);

export default router