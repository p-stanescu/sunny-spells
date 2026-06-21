// src/back-end/api-server/app.ts
import { Hono } from 'hono';
import { devRouter } from './routes.ts';

export const server = new Hono();

server.route('/', devRouter);
