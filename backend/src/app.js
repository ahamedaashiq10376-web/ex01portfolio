import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { apiRateLimiter, formRateLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { createContactController } from './controllers/contactController.js';
import { createHireController } from './controllers/hireController.js';
import { createHealthController } from './controllers/healthController.js';
import { createContactRouter } from './routes/contactRoutes.js';
import { createHireRouter } from './routes/hireRoutes.js';
import { createHealthRouter } from './routes/healthRoutes.js';

/**
 * Builds and configures the Express application.
 * Accepts optional dependency overrides for deterministic automated testing.
 */
export const createApp = (overrides = {}) => {
  const app = express();

  app.set('trust proxy', 1);

  // Security headers
  app.use(helmet());

  // Strict CORS configuration
  const allowedOrigins = overrides.corsOrigins || env.corsOrigins;
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) return callback(null, true);
        if (!env.isProduction && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
          return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  // Body parser with tight payload ceiling
  app.use(express.json({ limit: '50kb' }));

  // General API rate limit
  app.use('/api', overrides.apiLimiter || apiRateLimiter);

  // Controllers & Routers
  const contactController = createContactController(overrides);
  const hireController = createHireController(overrides);
  const healthController = createHealthController(overrides);
  const submissionLimiter = overrides.formLimiter || formRateLimiter;

  app.use('/api/health', createHealthRouter({ controller: healthController }));
  app.use('/api/contact', createContactRouter({ controller: contactController, rateLimiter: submissionLimiter }));
  app.use('/api/hire', createHireRouter({ controller: hireController, rateLimiter: submissionLimiter }));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

export default createApp;
