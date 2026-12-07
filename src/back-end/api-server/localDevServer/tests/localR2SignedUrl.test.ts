import { describe, expect, it } from 'vitest';

import { apiBasePath } from '../../apiRouteConfiguration.ts';
import { localServer } from '../localServer.ts';

describe('local API signed URL', () => {
  it('returns the local weather-cache URL', async () => {
    const response = await localServer.request(`${apiBasePath}/r2-signed-url`);

    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toStrictEqual({
      url: `${apiBasePath}/weather-cache`,
      expiresAt: expect.any(String),
    });
  });
});
