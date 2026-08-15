import { serve } from '@hono/node-server';
import { localServer } from './localServer.ts';

serve(
  {
    fetch: localServer.fetch,
    port: 8787,
  },
  (info) => {
    console.log(
      `Local development API server running at http://localhost:${info.port}`,
    );
  },
);
