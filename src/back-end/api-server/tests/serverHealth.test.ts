import { describe, expect, it } from 'vitest';

import { server } from '../server.ts';

describe('GET /health', () => {
  it('should return the local API server health response', async () => {
    const response = await server.request('/health');

    expect(response.status).toBe(200);

    expect(await response.json()).toStrictEqual({
      ok: true,
      service: 'local-api-server',
    });
  });
});
