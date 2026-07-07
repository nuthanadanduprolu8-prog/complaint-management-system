const nodemailer = require('nodemailer');

// Creates a reusable transporter. In development without real SMTP creds,
// this will simply log a warning and skip sending rather than crashing the app.
const createTransporter = () => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const sendEmail = async ({ to, subject, html }) => {
  const transporter = createTransporter();

  if (!transporter) {
    console.warn(`[Email skipped - no SMTP config] To: ${to} | Subject: ${subject}`);
    return { skipped: true };
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to,
      subject,
      html,
    });
    return info;
  } catch (error) {
    console.error('Email send error:', error.message);
    // Do not throw - email failures should never break the main request flow
    return { error: error.message };
  }
};

module.exports = sendEmail;
