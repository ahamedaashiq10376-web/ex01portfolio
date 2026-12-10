import { env } from '../config/env.js';
import { isDatabaseConnected } from '../config/db.js';
import { isMailerConfigured } from '../config/mailer.js';

export const createHealthController = (deps = {}) => ({
  getHealthStatus: (_req, res) => {
    const dbConnected = (deps.isDatabaseConnected || isDatabaseConnected)();
    const mailerConfigured = (deps.isMailerConfigured || isMailerConfigured)();

    return res.status(200).json({
      success: true,
      service: 'aashiq-portfolio-backend',
      environment: env.nodeEnv,
      database: {
        name: env.mongodbDbName,
        connected: dbConnected,
      },
      mailer: {
        configured: mailerConfigured,
      },
      timestamp: new Date().toISOString(),
    });
  },
});

export const { getHealthStatus } = createHealthController();
