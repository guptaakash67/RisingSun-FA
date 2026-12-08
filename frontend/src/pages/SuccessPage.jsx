// SuccessPage.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';

const SuccessPage = () => {
  const location = useLocation();
  const { verified, paymentType, name } = location.state || {};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-lg w-full">
        <h2 className={`text-3xl font-semibold mb-4 ${verified ? 'text-green-600' : 'text-gray-700'}`}>
          {verified ? 'Payment Successful!' : 'Payment status unavailable'}
        </h2>
        <p className="text-gray-600 text-lg mb-6">
          {verified
            ? paymentType === 'donation'
              ? 'Thank you for supporting Rising Sun Football Academy!'
              : `Thank you for your admission payment${name ? `, ${name}` : ''}!`
            : 'Please return to the payment page to check your payment status.'}
        </p>
        <button
          onClick={() => window.location.href = '/'}
          className="w-full py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition duration-300"
        >
          Go to Homepage
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;
