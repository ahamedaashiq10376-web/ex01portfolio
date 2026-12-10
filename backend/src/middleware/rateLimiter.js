import rateLimit from 'express-rate-limit';

/**
 * Creates a rate limiter for public contact and hiring enquiry endpoints
 * to prevent automated spam and abuse.
 */
export const createFormRateLimiter = ({ windowMs = 15 * 60 * 1000, max = 10 } = {}) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: 'Too many submissions from this IP. Please try again later.',
    },
  });

export const formRateLimiter = createFormRateLimiter();

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please slow down and try again shortly.',
  },
});
