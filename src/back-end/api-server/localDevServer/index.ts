import { serve } from '@hono/node-server';
import { localServer } from './localServer.ts';

serve(
  {
    fetch: localServer.fetch,
    port: Number(process.env.BACKEND_PORT),
  },
  (info) => {
    console.log(
      `Local development API server running at http://localhost:${info.port}`,
    );
  },
);
