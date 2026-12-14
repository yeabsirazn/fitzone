const path = require('node:path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

function required(name, fallback) {
  const value = process.env[name] || fallback;
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

const nodeEnv = process.env.NODE_ENV || 'development';

module.exports = {
  nodeEnv,
  port: Number(process.env.PORT || 5000),
  databaseUrl: required(nodeEnv === 'test' ? 'TEST_DATABASE_URL' : 'DATABASE_URL', 'postgresql://fitzone:fitzone_password@localhost:5432/fitzone'),
  jwtSecret: required('JWT_SECRET', nodeEnv === 'test' ? 'test-secret-at-least-32-characters-long' : ''),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  cookieSecure: process.env.COOKIE_SECURE === 'true',
  adminEmail: process.env.ADMIN_EMAIL,
  adminPassword: process.env.ADMIN_PASSWORD,
  adminFullName: process.env.ADMIN_FULL_NAME || 'FitZone Administrator',
};
