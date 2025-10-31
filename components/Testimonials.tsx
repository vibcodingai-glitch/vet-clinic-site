import React from 'react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Folake O.',
    message: 'The most compassionate and thorough care for my dog. The vet and staff are fantastic! Highly recommend.',
    img: '/reviews/brooke-cagle-oTweoxMKdkA-unsplash.jpg',
  },
  {
    name: 'Mr. Adewale',
    message: 'Excellent service, clear communication and affordable prices. Thank you for taking care of our cat!',
    img: '/reviews/seth-doyle-uJ8LNVCBjFQ-unsplash.jpg',
  },
  {
    name: 'Precious Idowu',
    message: 'We visit monthly for grooming, and my pets are always happy. Truly a family-friendly clinic.',
    img: '/reviews/ayo-ogunseinde-6W4F62sN_yI-unsplash.jpg',
  },
  {
    name: 'Mrs. Nneka',
    message: 'Convenient location and expert staff. Booking an appointment was simple and quick. I love this place!',
    img: '/reviews/matthew-hamilton-tNCH0sKSZbA-unsplash.jpg',
  },
];

export default function Testimonials() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16" id="testimonials">
      <h2 className="text-3xl font-bold text-primary mb-8">Testimonials</h2>
      <div className="grid sm:grid-cols-2 gap-8">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-2xl bg-white border border-blue-50 shadow p-6 flex flex-col items-center gap-3 text-center">
            <Image src={t.img} alt={t.name} width={70} height={70} className="rounded-full object-cover border-2 border-primary mb-1" />
            <div className="font-bold text-primary">{t.name}</div>
            <div className="italic text-gray-800">"{t.message}"</div>
          </div>
        ))}
      </div>
    </div>
  );
}
