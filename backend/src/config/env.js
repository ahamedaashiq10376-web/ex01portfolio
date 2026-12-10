import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load backend/.env explicitly so running from root or backend/ works reliably
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const parseOrigins = (raw) =>
  (raw || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  corsOrigins: parseOrigins(
    process.env.CORS_ORIGINS || 'http://localhost:3000,https://aashiq.online,https://www.aashiq.online'
  ),
  mongodbUri: (process.env.MONGODB_URI || '').trim(),
  mongodbDbName: (process.env.MONGODB_DB_NAME || 'aashiq_portfolio').trim(),
  gmailUser: (process.env.GMAIL_USER || '').trim(),
  gmailAppPassword: (process.env.GMAIL_APP_PASSWORD || '').trim(),
  resendApiKey: (process.env.RESEND_API_KEY || '').trim(),
  mailReceiver: (process.env.MAIL_RECEIVER || 'ahamedaashiq10376@mountzion.ac.in').trim(),
};
