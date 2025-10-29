import React from 'react';
import Image from 'next/image';

const services = [
  { name: 'Consultation', price: '₦5,000', img: '/vet-images/anya-prygunova-u2H8mUzoF2Q-unsplash.jpg' },
  { name: 'Vaccination', price: '₦7,500', img: '/vet-images/priscilla-du-preez-2hc6ocDAsNY-unsplash.jpg' },
  { name: 'Grooming', price: '₦6,000', img: '/vet-images/karlo-tottoc-ybZ5hRxaWS4-unsplash.jpg' },
  { name: 'Surgery', price: '₦25,000+', img: '/vet-images/karsten-winegeart-loJL4ijUobg-unsplash.jpg' },
  { name: 'Pet Boarding', price: '₦10,000/night', img: '/vet-images/lydia-torrey-AovflqCt9Ws-unsplash.jpg' },
  { name: 'Deworming', price: '₦3,000', img: '/vet-images/karlo-tottoc-y_EbiAIQrp4-unsplash.jpg' }
];

export default function Services() {
  return (
    <div className="max-w-screen-xl mx-auto px-4 py-16" id="services">
      <h2 className="text-3xl font-bold text-primary mb-6">Our Services & Prices</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => (
          <div key={service.name} className="bg-white rounded-xl shadow p-5 flex flex-col items-center gap-3 border border-blue-50 hover:-translate-y-1 hover:shadow-lg transition">
            <Image src={service.img} alt={service.name} width={180} height={120} className="rounded-lg object-cover" />
            <div className="text-lg font-semibold text-primary">{service.name}</div>
            <div className="text-md text-primary/80 font-bold">{service.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
