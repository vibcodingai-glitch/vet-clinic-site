import React from 'react';

const menu = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Prices', href: '#prices' },
  { label: 'Location', href: '#location' },
  { label: 'Testimonials', href: '#testimonials' },
];

export default function MainMenu() {
  return (
    <nav className="sticky top-0 z-20 bg-white border-b border-slate-200 shadow-sm">
      <ul className="flex justify-center gap-8 p-3">
        {menu.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="text-primary hover:text-accent font-semibold transition-all cursor-pointer">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
