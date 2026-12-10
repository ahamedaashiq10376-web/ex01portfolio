import { env } from './env.js';

export const isMailerConfigured = () =>
  Boolean(env.resendApiKey && env.mailReceiver);

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sendEmail = async ({ to, replyTo, subject, text, html }) => {
  if (!isMailerConfigured()) {
    return {
      sent: false,
      skipped: true,
      reason: 'Resend API credentials not configured',
    };
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Aashiq Portfolio <notifications@aashiq.online>',
      to: [to],
      reply_to: replyTo,
      subject,
      text,
      html,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Resend email failed');
  }

  return { sent: true, skipped: false, id: result.id };
};

export const sendContactNotification = async ({
  name,
  email,
  subject,
  message,
}) => {
  const resolvedSubject = subject || 'General Portfolio Inquiry';

  return sendEmail({
    to: env.mailReceiver,
    replyTo: email,
    subject: `[Portfolio Contact] ${resolvedSubject} — from ${name}`,
    text: [
      'New Contact Message from aashiq.online',
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${resolvedSubject}`,
      '',
      'Message:',
      message,
    ].join('\n'),
    html: `
      <div style="font-family:Arial,sans-serif;padding:24px;">
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${escapeHtml(name)}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Subject:</b> ${escapeHtml(resolvedSubject)}</p>
        <p><b>Message:</b></p>
        <p>${escapeHtml(message)}</p>
      </div>
    `,
  });
};

export const sendHireNotification = async ({
  recruiterName,
  companyName,
  email,
  jobRole,
  message,
}) => {
  return sendEmail({
    to: env.mailReceiver,
    replyTo: email,
    subject: `[Hire Enquiry] ${jobRole} at ${companyName} — ${recruiterName}`,
    text: [
      'New Hiring Enquiry from aashiq.online',
      `Recruiter: ${recruiterName}`,
      `Company: ${companyName}`,
      `Email: ${email}`,
      `Job Role: ${jobRole}`,
      '',
      'Message:',
      message,
    ].join('\n'),
    html: `
      <div style="font-family:Arial,sans-serif;padding:24px;">
        <h2>New Hiring Enquiry</h2>
        <p><b>Recruiter:</b> ${escapeHtml(recruiterName)}</p>
        <p><b>Company:</b> ${escapeHtml(companyName)}</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Job Role:</b> ${escapeHtml(jobRole)}</p>
        <p><b>Message:</b></p>
        <p>${escapeHtml(message)}</p>
      </div>
    `,
  });
};