import 'dotenv/config';
import nodemailer from 'nodemailer';

const { SMTP_USER, SMTP_PASS } = process.env;

if (!SMTP_USER || !SMTP_PASS) {
  throw new Error('SMTP_USER and SMTP_PASS must be set in the backend environment.');
}

export const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});