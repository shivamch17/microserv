import Fastify from 'fastify';
import dotenv from 'dotenv';

import mailRoutes from './services/mail/routes';
// import other services later

dotenv.config();

const app = Fastify({ logger: true });

app.register(mailRoutes, { prefix: '/mail' });

app.get('/', async () => {
  return { message: 'MicroServ 🚀 running' };
});

const start = async () => {
  try {
    await app.listen({
      port: Number(process.env.PORT) || 3000,
      host: '0.0.0.0' // IMPORTANT for deployment
    });

    console.log(`Server running`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();