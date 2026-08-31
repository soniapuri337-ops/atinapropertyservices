/**
 * Enquiry handler — server-side validation.
 *
 * The site itself is a static build, so the client-side checks in
 * src/pages/Contact.jsx can be bypassed by anyone posting directly. This
 * function repeats every one of them on the server, which is where they
 * actually count.
 *
 * Deploy: drop this file in place on Vercel (it is picked up automatically as
 * /api/enquiry) and set VITE_FORM_ENDPOINT=/api/enquiry. On Netlify, move it
 * to netlify/functions/enquiry.js and set the endpoint to
 * /.netlify/functions/enquiry.
 *
 * Required environment variables (see .env.example):
 *   ENQUIRY_TO       address the enquiry is delivered to
 *   ENQUIRY_FROM     verified sender address
 *   RESEND_API_KEY   or swap sendEmail() for whichever provider you use
 *
 * No key is ever hardcoded, and none of these are VITE_ prefixed, so they
 * stay server-side and never reach the browser bundle.
 */

const MAX = { name: 120, email: 200, phone: 40, address: 300, message: 4000 };

const clean = (value, limit) => String(value ?? '').trim().slice(0, limit);

function validate(body) {
  const errors = {};

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const phone = clean(body.phone, MAX.phone);
  const address = clean(body.address, MAX.address);
  const message = clean(body.message, MAX.message);
  const units = clean(body.units, 10);

  if (!name) errors.name = 'Enter your name so we know who we are replying to.';

  if (!email) {
    errors.email = 'Enter an email address so we can send the proposal.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'That email address is missing an @ or a domain. Check it and try again.';
  }

  if (phone && !/^[\d\s+()-]{7,}$/.test(phone)) {
    errors.phone = 'Use digits, spaces and + only, or leave it blank.';
  }

  if (!address) errors.address = 'Enter the property address or at least the postcode.';

  if (units) {
    const n = Number(units);
    if (!Number.isInteger(n) || n < 1 || n > 1000) {
      errors.units = 'Enter the number of flats in the block as a whole number.';
    }
  }

  if (body.consent !== true && body.consent !== 'true') {
    errors.consent = 'Tick the box to confirm we can use your details to reply.';
  }

  return { errors, values: { name, email, phone, address, message, units } };
}

async function sendEmail({ values, role, service }) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM;

  if (!key || !to || !from) {
    throw new Error('Mail transport is not configured: set RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM.');
  }

  const lines = [
    `Name:     ${values.name}`,
    `Email:    ${values.email}`,
    `Phone:    ${values.phone || '—'}`,
    `Address:  ${values.address}`,
    `Role:     ${role || '—'}`,
    `Service:  ${service || '—'}`,
    `Units:    ${values.units || '—'}`,
    '',
    values.message || '(no message)',
  ];

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: values.email,
      subject: `Website enquiry — ${values.address}`,
      text: lines.join('\n'),
    }),
  });

  if (!response.ok) {
    throw new Error(`Mail provider returned ${response.status}`);
  }
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Use POST.' });
  }

  let body = request.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return response.status(400).json({ error: 'Body must be JSON.' });
    }
  }
  if (!body || typeof body !== 'object') {
    return response.status(400).json({ error: 'Body must be JSON.' });
  }

  // Reject anything that arrives without the honesty of a real submission.
  const { errors, values } = validate(body);
  if (Object.keys(errors).length > 0) {
    return response.status(422).json({ errors });
  }

  try {
    await sendEmail({
      values,
      role: clean(body.role, 60),
      service: clean(body.service, 60),
    });
  } catch (error) {
    console.error('Enquiry delivery failed:', error.message);
    return response.status(502).json({
      error: 'The enquiry could not be delivered. Please call 01992 93 98 99.',
    });
  }

  return response.status(200).json({ ok: true });
}
