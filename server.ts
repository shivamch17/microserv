import Fastify from 'fastify';
import awsLambdaFastify from '@fastify/aws-lambda';
import mailRoutes from './services/mail/routes';

const app = Fastify();

app.register(mailRoutes, { prefix: '/mail' });

app.get('/', async () => {
  return { message: 'PulseStack running 🚀' };
});

export const handler = awsLambdaFastify(app);