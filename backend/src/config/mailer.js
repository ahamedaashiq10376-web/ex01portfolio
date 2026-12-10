import nodemailer from 'nodemailer';
import { env } from './env.js';

let cachedTransporter = null;

/**
 * Checks whether Gmail SMTP credentials are configured in environment variables.
 */
export const isMailerConfigured = () =>
  Boolean(env.gmailUser && env.gmailAppPassword && env.mailReceiver);

/**
 * Lazily constructs and reuses a Nodemailer Gmail SMTP transporter.
 */
const getTransporter = () => {
  if (!isMailerConfigured()) {
    return null;
  }

  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: env.gmailUser,
        pass: env.gmailAppPassword,
      },
    });
  }

  return cachedTransporter;
};

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/**
 * Sends a notification email when a visitor submits the Contact Form.
 */
export const sendContactNotification = async ({ name, email, subject, message }) => {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, skipped: true, reason: 'Gmail SMTP credentials not configured' };
  }

  const resolvedSubject = subject ? subject : 'General Portfolio Inquiry';

  const mailOptions = {
    from: `"Portfolio Contact | aashiq.online" <${env.gmailUser}>`,
    to: env.mailReceiver,
    replyTo: email,
    subject: `[Portfolio Contact] ${resolvedSubject} — from ${name}`,
    text: [
      'New Contact Message from aashiq.online',
      '----------------------------------------',
      `Name:    ${name}`,
      `Email:   ${email}`,
      `Subject: ${resolvedSubject}`,
      '',
      'Message:',
      message,
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #050916; color: #f1f5f9; padding: 24px; border-radius: 12px; border: 1px solid #00d4ff;">
        <h2 style="margin-top: 0; color: #00d4ff;">New Contact Message</h2>
        <p style="color: #94a3b8; font-size: 14px;">Submitted via <strong>aashiq.online</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr><td style="padding: 8px 0; color: #94a3b8; width: 110px;"><strong>Name:</strong></td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;"><strong>Email:</strong></td><td><a href="mailto:${escapeHtml(email)}" style="color: #7ee8ff;">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;"><strong>Subject:</strong></td><td>${escapeHtml(resolvedSubject)}</td></tr>
        </table>
        <div style="background: #0b1124; padding: 16px; border-radius: 8px; border-left: 3px solid #ff1a3c; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
  return { sent: true, skipped: false };
};

/**
 * Sends a notification email when a recruiter submits a Hire Me enquiry.
 */
export const sendHireNotification = async ({ recruiterName, companyName, email, jobRole, message }) => {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, skipped: true, reason: 'Gmail SMTP credentials not configured' };
  }

  const mailOptions = {
    from: `"Portfolio Hire Me | aashiq.online" <${env.gmailUser}>`,
    to: env.mailReceiver,
    replyTo: email,
    subject: `[Hire Enquiry] ${jobRole} at ${companyName} — ${recruiterName}`,
    text: [
      'New Hiring Enquiry from aashiq.online',
      '----------------------------------------',
      `Recruiter: ${recruiterName}`,
      `Company:   ${companyName}`,
      `Email:     ${email}`,
      `Job Role:  ${jobRole}`,
      '',
      'Message:',
      message,
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #050916; color: #f1f5f9; padding: 24px; border-radius: 12px; border: 1px solid #ff1a3c;">
        <h2 style="margin-top: 0; color: #ff4d6d;">New Hiring Enquiry</h2>
        <p style="color: #94a3b8; font-size: 14px;">Submitted via <strong>aashiq.online</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr><td style="padding: 8px 0; color: #94a3b8; width: 130px;"><strong>Recruiter:</strong></td><td>${escapeHtml(recruiterName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;"><strong>Company:</strong></td><td>${escapeHtml(companyName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;"><strong>Email:</strong></td><td><a href="mailto:${escapeHtml(email)}" style="color: #7ee8ff;">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;"><strong>Job Role:</strong></td><td style="color: #00d4ff;"><strong>${escapeHtml(jobRole)}</strong></td></tr>
        </table>
        <div style="background: #0b1124; padding: 16px; border-radius: 8px; border-left: 3px solid #00d4ff; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
  return { sent: true, skipped: false };
};
