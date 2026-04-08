
import type { NextApiRequest, NextApiResponse } from 'next';
import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_FROM_NUMBER;
const twilioClient = accountSid && authToken ? twilio(accountSid, authToken) : null;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { firstName, lastName, phone, concerns } = req.body;
  if (!firstName || !lastName || !phone || !concerns) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // --- Real SMS sending logic ---
  if (!twilioClient || !fromNumber) {
    return res.status(500).json({ error: 'Twilio is not configured. Set environment variables.' });
  }
  try {
    await twilioClient.messages.create({
      body: `Hi ${firstName}, your appointment for "${concerns}" is booked!`,
      from: fromNumber,
      to: phone,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to send SMS' });
  }
  return res.status(200).json({ success: true });
}
