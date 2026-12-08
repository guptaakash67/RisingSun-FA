// OnlineAdmission.jsx
import React, { useState } from 'react';
import RAZORPAY_PAYMENT_LINK from '../utils/razorpayPaymentLink';

const OnlineAdmission = () => {
  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    gender: 'Male',
    role: 'Striker',
    mode: 'Online',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="p-10" style={{ backgroundImage: "url('https://prolevelacademy.com/wp-content/uploads/2022/07/New-HP1.jpg')" }}>
      <div className="max-w-lg mx-auto p-20 bg-gray-400 shadow-md rounded-lg border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Online Admission</h2>
        
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
          <input 
            type="text" 
            name="name" 
            placeholder="Enter your full name" 
            value={formData.name} 
            onChange={handleChange} 
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Date of Birth</label>
          <input 
            type="date" 
            name="dateOfBirth" 
            value={formData.dateOfBirth} 
            onChange={handleChange} 
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Gender</label>
          <select 
            name="gender" 
            value={formData.gender} 
            onChange={handleChange} 
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Role</label>
          <select 
            name="role" 
            value={formData.role} 
            onChange={handleChange} 
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="Striker">Striker</option>
            <option value="Defender">Defender</option>
            <option value="Goalkeeper">Goalkeeper</option>
            <option value="Midfielder">Midfielder</option>
          </select>
        </div>

        <p className="mt-4 text-sm text-gray-800">
          The hosted payment link does not submit these admission details to the academy. After paying, contact the academy with your payment reference and admission information.
        </p>
        <a
          href={RAZORPAY_PAYMENT_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 mt-4 text-center text-white rounded-lg bg-green-600 hover:bg-green-700"
        >
          Open Razorpay payment link
        </a>
      </div>
    </div>
  );
};

export default OnlineAdmission;
