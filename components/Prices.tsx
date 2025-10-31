import React from 'react';

// Slightly redundant with services but separates a pricing table for clarity if needed
const prices = [
  { service: 'Consultation', price: '₦5,000' },
  { service: 'Vaccination', price: '₦7,500' },
  { service: 'Grooming', price: '₦6,000' },
  { service: 'Surgery', price: '₦25,000+' },
  { service: 'Pet Boarding', price: '₦10,000/night' },
  { service: 'Deworming', price: '₦3,000' }
];

export default function Prices() {
  return (
    <div className="max-w-xl mx-auto px-4 py-10" id="prices">
      <h2 className="text-2xl font-bold text-primary mb-4">Pricing Table</h2>
      <table className="w-full text-left bg-white border border-blue-50 rounded-xl shadow overflow-hidden">
        <thead className="bg-primary text-white">
          <tr>
            <th className="py-2 px-4">Service</th>
            <th className="py-2 px-4">Price</th>
          </tr>
        </thead>
        <tbody>
          {prices.map((row) => (
            <tr key={row.service} className="even:bg-slate-50">
              <td className="py-2 px-4 font-semibold">{row.service}</td>
              <td className="py-2 px-4">{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
