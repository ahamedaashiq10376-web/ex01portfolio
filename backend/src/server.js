import { env } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { isMailerConfigured } from './config/mailer.js';
import { createApp } from './app.js';

const startServer = async () => {
  await connectDatabase();

  if (!isMailerConfigured()) {
    console.warn(
      '[Mailer] GMAIL_USER or GMAIL_APP_PASSWORD is missing in backend/.env. Email notifications will be skipped until configured.'
    );
  }

  const app = createApp();

  const server = app.listen(env.port, () => {
    console.log(`[Server] Running in ${env.nodeEnv} mode on http://localhost:${env.port}`);
  });

  const shutdown = async (signal) => {
    console.log(`[Server] Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

startServer();
