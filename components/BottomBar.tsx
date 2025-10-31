import React from 'react';

export default function BottomBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-primary text-white flex items-center justify-center py-3 z-50 shadow-xl">
      <a href="tel:08163486169" className="mr-4 font-bold text-lg hover:underline">
        0816.348.6169
      </a>
      <span className="hidden sm:inline">|</span>
      <span className="ml-4">Call to make an appointment</span>
    </div>
  );
}
