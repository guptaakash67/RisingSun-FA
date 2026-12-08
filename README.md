# Rising Sun Football Academy

A React frontend and Express/MongoDB backend for the Rising Sun Football Academy website.

## Requirements

- Node.js and npm
- MongoDB, running locally or available through MongoDB Atlas
- A Gmail account with an App Password for authentication emails

## Local setup

### Backend

In a PowerShell terminal:

```powershell
cd BACKEND
npm install
Copy-Item .env.example .env
```

Edit `BACKEND/.env` and set the following values:

```env
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
MONGO_URI=mongodb://127.0.0.1:27017/rising_sun_fa
JWT_SECRET_KEY=your-generated-secret
SMTP_USER=your-sender@gmail.com
SMTP_PASS=your-gmail-app-password
```

Generate a JWT secret locally:

```powershell
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Optional `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` values are only needed for API-based Razorpay checkout. The current website uses a hosted Razorpay payment link and does not require these API keys.

Start the backend:

```powershell
npm run dev
```

The backend listens on `http://localhost:4000` by default.

### Frontend

In a second terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

The frontend API base URL defaults to `http://localhost:4000/` in `frontend/.env.example`. Keep the trailing slash. Open the URL printed by the development server.

Build the frontend for production with:

```powershell
npm run build
```

## Payments

The Donate and Online Admission pages open the hosted payment link configured in [`razorpayPaymentLink.js`](./frontend/src/utils/razorpayPaymentLink.js).

Hosted-link payments are **manual**: the website does not receive payment confirmation or automatically create/confirm admissions. Verify the transaction in the Razorpay Dashboard and match it with the customer’s admission details. The Online Admission form currently remains on the page and is not submitted automatically.

For production, configure the frontend API URL and backend environment variables in the hosting providers’ settings. Set `FRONTEND_URL` to the deployed frontend origin so backend CORS allows it. Frontend `REACT_APP_*` values are embedded at build time, so rebuild after changing them.

## Secrets

Local `.env` files are ignored by Git. Never commit or share JWT secrets, Gmail App Passwords, MongoDB credentials, or Razorpay API secrets. Use `.env.example` files as templates only.
