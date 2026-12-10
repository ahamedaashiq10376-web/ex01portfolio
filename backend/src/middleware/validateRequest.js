const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips HTML angle brackets, null bytes, and unsafe control characters from user input.
 */
export const sanitizeText = (value) => {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim();
};

const isValidEmail = (email) => EMAIL_REGEX.test(email) && email.length <= 160;

/**
 * Validates and sanitizes incoming Contact Form requests.
 */
export const validateContactPayload = (req, res, next) => {
  const name = sanitizeText(req.body?.name);
  const email = sanitizeText(req.body?.email).toLowerCase();
  const subject = sanitizeText(req.body?.subject) || 'General Portfolio Inquiry';
  const message = sanitizeText(req.body?.message);

  const errors = [];

  if (!name || name.length < 2 || name.length > 100) {
    errors.push({ field: 'name', message: 'Name must be between 2 and 100 characters.' });
  }
  if (!email || !isValidEmail(email)) {
    errors.push({ field: 'email', message: 'Please provide a valid email address.' });
  }
  if (subject.length > 150) {
    errors.push({ field: 'subject', message: 'Subject cannot exceed 150 characters.' });
  }
  if (!message || message.length < 5 || message.length > 3000) {
    errors.push({ field: 'message', message: 'Message must be between 5 and 3000 characters.' });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors[0].message,
      errors,
    });
  }

  req.sanitizedBody = { name, email, subject, message };
  return next();
};

/**
 * Validates and sanitizes incoming Hire Me enquiry requests.
 */
export const validateHirePayload = (req, res, next) => {
  const recruiterName = sanitizeText(req.body?.recruiterName);
  const companyName = sanitizeText(req.body?.companyName);
  const email = sanitizeText(req.body?.email).toLowerCase();
  const jobRole = sanitizeText(req.body?.jobRole);
  const message = sanitizeText(req.body?.message);

  const errors = [];

  if (!recruiterName || recruiterName.length < 2 || recruiterName.length > 100) {
    errors.push({ field: 'recruiterName', message: 'Recruiter name must be between 2 and 100 characters.' });
  }
  if (!companyName || companyName.length < 2 || companyName.length > 120) {
    errors.push({ field: 'companyName', message: 'Company name must be between 2 and 120 characters.' });
  }
  if (!email || !isValidEmail(email)) {
    errors.push({ field: 'email', message: 'Please provide a valid email address.' });
  }
  if (!jobRole || jobRole.length < 2 || jobRole.length > 120) {
    errors.push({ field: 'jobRole', message: 'Job role must be between 2 and 120 characters.' });
  }
  if (!message || message.length < 5 || message.length > 3000) {
    errors.push({ field: 'message', message: 'Message must be between 5 and 3000 characters.' });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors[0].message,
      errors,
    });
  }

  req.sanitizedBody = { recruiterName, companyName, email, jobRole, message };
  return next();
};
