import React, { useState } from 'react';
// Import a sample animal image from vet-images for the hero
import Image from 'next/image';

const heroImage = '/vet-images/karsten-winegeart-KIVQIZnDbWI-unsplash.jpg';

export default function Hero() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-10 py-16 px-4 bg-white/80 backdrop-blur rounded-2xl shadow-2xl mt-6 max-w-screen-xl mx-auto ring-1 ring-primary/10">
      <div className="flex-1 flex flex-col gap-5 text-left min-w-[320px]">
        <div className="font-extrabold text-3xl sm:text-5xl text-primary tracking-tight">FamilyVet Clinic</div>
        <div className="text-lg sm:text-xl text-gray-900 mb-2">Caring for your pets like family – compassionate, expert veterinary care in Lagos.</div>
        <AppointmentForm />
      </div>
      <div className="flex-1 flex items-center justify-center">
        <Image src={heroImage} alt="Family Vet Clinic" width={420} height={460} priority className="rounded-2xl shadow-xl ring-1 ring-primary/20" />
      </div>
    </div>
  );
}

function AppointmentForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<string|null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSent(null);
    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Error sending');
      setSent('Appointment request sent! We will contact you soon.');
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch {
      setSent('Failed to send, please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-secondary/80 border border-primary shadow p-4 rounded-xl flex flex-col gap-3 mt-3 max-w-md">
      <div>
        <input className="w-full px-3 py-2 rounded border border-slate-300 mb-2 focus:ring-primary focus:border-primary outline-none" required name="name" type="text" placeholder="Your Name" value={formData.name} onChange={handleChange} />
        <input className="w-full px-3 py-2 rounded border border-slate-300 mb-2 focus:ring-primary focus:border-primary outline-none" required name="phone" type="tel" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
        <input className="w-full px-3 py-2 rounded border border-slate-300 mb-2 focus:ring-primary focus:border-primary outline-none" required name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
        <textarea className="w-full px-3 py-2 rounded border border-slate-300 mb-2 focus:ring-primary focus:border-primary outline-none" required name="message" placeholder="How can we help you?" value={formData.message} onChange={handleChange} />
      </div>
      <button type="submit" disabled={sending} className="bg-primary text-white px-6 py-2 rounded font-semibold shadow hover:bg-primary/90 transition" >
        {sending ? 'Sending...' : 'Send'}
      </button>
      {sent && <div className="p-2 text-center text-primary font-semibold">{sent}</div>}
    </form>
  );
}
