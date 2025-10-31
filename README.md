# FamilyVet Clinic Website

A professional Next.js website for a veterinary clinic, featuring services, pricing, location map, testimonials, and appointment booking functionality.

## Tech Stack
- Next.js 14.2.3
- React 18.2.0
- TypeScript
- Tailwind CSS
- Resend (for email notifications)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

Build the production version:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Environment Variables

For the appointment form to work, you'll need to set up environment variables:

```env
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_sender_email@domain.com
RESEND_TO_EMAIL=recipient@example.com
```

## Deployment

This project is configured for deployment on Vercel. Simply connect your GitHub repository to Vercel and it will automatically deploy.

## Features

- Responsive design for mobile and desktop
- Service listings with images
- Pricing table
- Google Maps integration
- Testimonials section
- Appointment booking form
- Sticky navigation and bottom call-to-action bar
