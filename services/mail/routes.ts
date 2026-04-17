import { FastifyInstance } from 'fastify';
import { sendMail } from './service';

export default async function (app: FastifyInstance) {

  app.post('/send', async (req: any, reply) => {
    const result = await sendMail(req.body);
    return result;
  });

}