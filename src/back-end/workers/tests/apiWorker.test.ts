import { describe, expect, it } from 'vitest';

import { server } from '../../api-server/server.ts';
import cloudflareApiWorker from '../apiWorker.ts';

describe('apiWorker unit test cases', () => {
  it('should pass requests to the Sunny Spells API server', async () => {
    const response = await cloudflareApiWorker.fetch(
      new Request('https://example.com/sunny-spells/r2-signed-url'),
      { FRONTEND_ORIGIN: 'https://sunny-spells.pages.dev' },
      {} as ExecutionContext,
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Invalid R2 signed URL request',
    });
  });

  it('should expose the Hono server as the default Cloudflare Worker export', () => {
    expect(cloudflareApiWorker).toBe(server);
  });
});
