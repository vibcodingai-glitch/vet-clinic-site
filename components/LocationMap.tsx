import React from 'react';

// Static embed for Google Maps, could add more fallback/embed options
const mapAddress =
  '7/9 biliaminu akinsanya Street off NNPC ilamose Ejigbo lagos';
const mapEmbed =
  'https://www.google.com/maps?q=7/9+biliaminu+akinsanya+Street+off+NNPC+ilamose+Ejigbo+lagos&output=embed';

export default function LocationMap() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-14" id="location">
      <h2 className="text-2xl font-bold text-primary mb-3">Find Us</h2>
      <div className="text-gray-800 mb-4">{mapAddress}</div>
      <div className="rounded-xl overflow-hidden border-2 border-primary shadow-lg aspect-video min-h-[350px]">
        <iframe
          title="Vet Clinic Map"
          src={mapEmbed}
          width="100%"
          height="350"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
