import { Hono } from 'hono';

import { localDevRouter } from './localDevRoutes.ts';
import { router } from './routes.ts';

export const server = new Hono();

server.route('/', router);
server.route('/dev', localDevRouter);
