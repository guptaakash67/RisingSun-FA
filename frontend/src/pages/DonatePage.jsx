import React from 'react';
import { IoIosFootball } from "react-icons/io";
import RAZORPAY_PAYMENT_LINK from '../utils/razorpayPaymentLink';

import donatePageImage from '../assets/donatePageImage.jpg'

const DonatePage = () => {
  return (
    <div className='font-poppins'>
        <div className='relative w-full flex flex-col items-center' style={{ backgroundImage: `url(${donatePageImage})` }}>
          <div className='flex flex-col items-center justify-center'>
            <h1 className='text-6xl font-bold mt-20 mb-4'>Fuel Our Passion for <span className='text-red-700'>Football</span></h1>
            <p className='text-lg mb-8 font-medium font-ptsans'>Every donation goes towards providing quality training and equipment for our players.</p>
            <h1 className=' text-black rounded-lg py-2 px-4 mb-20 text-4xl font-bold'>Donate Now</h1>
          </div>
          <div className='absolute  -bottom-12'>
            <IoIosFootball size={80} className='bg-white rounded-full w-16 h-16 md:w-24 md:h-24 animate-spin-slow'/>
          </div>
          
        </div>
        <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg text-center">
          <h2 className="text-xl font-semibold mb-3">Donate with Razorpay</h2>
          <p className="text-gray-700 mb-4">
            Choose the donation amount and complete payment on Razorpay.
          </p>
          <a
            href={RAZORPAY_PAYMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded"
          >
            Open Razorpay payment link
          </a>
        </div>
        <div className='relative h-72 w-full flex items-center justify-center'>
          
          <h1 className='absolute top-2/4 text-4xl font-semibold h-full'>Thanks For Donation.</h1>
        </div>
    </div>
  );
}

export default DonatePage;
