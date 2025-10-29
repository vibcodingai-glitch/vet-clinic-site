import type { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from 'resend';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, phone, email, message } = req.body as {
    name?: string; phone?: string; email?: string; message?: string;
  };
  if (!name || !phone || !email || !message) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ message: 'Resend API key not configured on server' });
  }
  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'delivered@resend.dev',
      to: process.env.RESEND_TO_EMAIL || 'vibcodingai@gmail.com',
      subject: `New Appointment Request from ${name}`,
      html: `<strong>Name:</strong> ${name}<br/><strong>Phone:</strong> ${phone}<br/><strong>Email:</strong> ${email}<br/><strong>Message:</strong> ${message}`,
    });
    return res.status(200).json({ message: 'Sent' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to send', error: err });
  }
}
