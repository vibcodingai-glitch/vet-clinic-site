import React from 'react';

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Prices', href: '#prices' },
  { label: 'Location', href: '#location' },
  { label: 'Testimonials', href: '#testimonials' },
];

const socials = [
  { name: 'Facebook', url: 'https://facebook.com', icon: <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12a10 10 0 008.02 9.8v-6.92h-2.42V12h2.42v-1.58c0-2.4 1.44-3.72 3.63-3.72 1.05 0 2.15.19 2.15.19v2.36h-1.21c-1.19 0-1.57.74-1.57 1.5V12h2.67l-.43 2.88h-2.24v6.92A10 10 0 0022 12z"></path></svg>},
  { name: 'Instagram', url: 'https://instagram.com', icon: <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><circle cx="12" cy="12" r="3.2"/><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4A5.8 5.8 0 0 1 16.2 22H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4zm8.7 2.3a1 1 0 0 1 1 1 1 1 0 0 1-1 1 1 1 0 0 1-1-1c0-.55.45-1 1-1z"/></svg>},
  { name: 'WhatsApp', url: 'https://wa.me/2348163486169', icon: <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12.04 2a9.9 9.9 0 00-8.54 14.84L2 22l5.3-1.41A10 10 0 1012.04 2zm0 2a8 8 0 110 16c-1.28 0-2.51-.3-3.61-.88l-.26-.13-3.06.82.82-2.96-.14-.27A8 8 0 0112.04 4zm-3.4 3.36c-.19 0-.46.07-.7.32-.24.26-.9.9-.9 2.17 0 1.27.93 2.5 1.06 2.67.13.18 1.83 2.94 4.44 4.01 2.2.9 2.65.73 3.13.68.48-.05 1.55-.63 1.77-1.25.22-.62.22-1.15.16-1.26-.06-.11-.24-.18-.5-.31-.26-.12-1.55-.77-1.79-.86-.24-.1-.41-.15-.59.15-.18.3-.68.86-.83 1.03-.15.16-.31.18-.57.06-.26-.12-1.1-.41-2.1-1.3-.78-.7-1.31-1.56-1.47-1.82-.15-.26-.02-.41.1-.54.1-.1.24-.26.36-.39.12-.14.16-.23.24-.39.08-.15.04-.29-.02-.41-.06-.12-.59-1.45-.81-1.98-.21-.53-.43-.46-.62-.46z"/></svg>},
];

export default function Footer() {
  return (
    <footer className="relative bg-white">
      <div className="absolute inset-0 bg-gradient-to-b from-clinicblue.light/60 to-white pointer-events-none" />
      <div className="relative max-w-screen-xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="text-2xl font-extrabold text-primary mb-3">FamilyVet Clinic</div>
          <p className="text-slate-600">Caring for your pets like family.</p>
          <div className="flex gap-4 items-center mt-4">
            {socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener" className="text-primary/90 hover:text-primary">{s.icon}</a>
            ))}
          </div>
        </div>
        <div>
          <div className="font-semibold text-primary mb-3">Quick Links</div>
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="text-slate-700 hover:text-primary">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-semibold text-primary mb-3">Contact</div>
          <ul className="space-y-2 text-slate-700">
            <li>Phone: <a className="hover:underline" href="tel:08163486169">0816.348.6169</a></li>
            <li>Address: 7/9 biliaminu akinsanya St,<br/> off NNPC ilamose Ejigbo, Lagos</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-primary mb-3">Opening Hours</div>
          <ul className="space-y-2 text-slate-700">
            <li>Mon–Fri: 8:00am – 6:00pm</li>
            <li>Sat: 9:00am – 4:00pm</li>
            <li>Sun: By appointment</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-slate-200">
        <div className="max-w-screen-xl mx-auto px-4 py-4 text-center text-sm text-slate-600">
          © {new Date().getFullYear()} FamilyVet Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
