import { env } from '../config/env.js';

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Malformed JSON payload.',
    });
  }

  if (err?.message === 'Origin not allowed by CORS') {
    return res.status(403).json({
      success: false,
      message: 'CORS policy blocked this request origin.',
    });
  }

  const statusCode = err?.statusCode || 500;
  const response = {
    success: false,
    message: statusCode >= 500 && env.isProduction
      ? 'Internal server error. Please try again later.'
      : err?.message || 'Internal server error.',
  };

  if (!env.isProduction && err?.stack) {
    response.stack = err.stack;
  }

  return res.status(statusCode).json(response);
};
