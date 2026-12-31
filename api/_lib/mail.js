import nodemailer from 'nodemailer';

// Sends email through a Gmail account, using a Google "app password" (not the account's normal password).
// Set GMAIL_USER and GMAIL_APP_PASSWORD in .env and in Vercel. Without them, mailReady() is false and nothing is sent.

let transport = null;

export const mailReady = () => Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

export async function sendMail({ to, subject, text, html }) {
  if (!mailReady()) throw new Error('Email is not set up (GMAIL_USER and GMAIL_APP_PASSWORD).');
  transport ??= nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, '') },
  });
  await transport.sendMail({ from: `TradeStep <${process.env.GMAIL_USER}>`, to, subject, text, html });
}

/** The site's public address for links in emails. Never taken from the request, so a link cannot be pointed elsewhere. */
export const siteUrl = () => (process.env.SITE_URL || 'https://www.tradestep.me').replace(/\/+$/, '');
