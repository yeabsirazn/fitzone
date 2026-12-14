const app = require('./app');
const env = require('./config/env');
const prisma = require('./config/database');

const server = app.listen(env.port, () => {
  console.log(`FitZone API listening on port ${env.port}`);
});

async function shutdown(signal) {
  console.log(`${signal} received. Closing FitZone API.`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
