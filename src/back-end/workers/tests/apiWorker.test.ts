import { describe, expect, it } from 'vitest';

import cloudflareApiWorker, { apiWorker } from '../apiWorker.ts';

describe('apiWorker unit test cases', () => {
  it('should pass requests to the Sunny Spells API server', async () => {
    const response = await apiWorker(
      new Request('https://example.com/sunny-spells/signed-asset-url'),
      { FRONTEND_ORIGIN: 'https://sunny-spells.pages.dev' } as Parameters<
        typeof apiWorker
      >[1],
      {} as ExecutionContext,
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Invalid signed asset URL request',
    });
  });

  it('should expose the fetch handler as the default Cloudflare Worker export', () => {
    expect(cloudflareApiWorker.fetch).toBe(apiWorker);
  });
});
