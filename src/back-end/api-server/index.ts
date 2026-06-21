import { serve } from '@hono/node-server';
import { server } from './server.ts';

serve(
  {
    fetch: server.fetch,
    port: 8787,
  },
  (info) => {
    console.log(`Local API server running at http://localhost:${info.port}`);
  },
);
