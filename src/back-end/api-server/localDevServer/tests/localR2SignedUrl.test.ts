import { describe, expect, it } from 'vitest';

import { localServer } from '../localServer.ts';

describe('GET /dev/r2-signed-url', () => {
  it('returns the local weather-cache URL', async () => {
    const response = await localServer.request('/dev/r2-signed-url');

    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toStrictEqual({
      url: '/sunny-spells/weather-cache',
      expiresAt: expect.any(String),
    });
  });
});
