import { describe, expect, it } from 'vitest';

import { server } from '../server.ts';

describe('local development routes', () => {
  it('should not include local development routes in the Worker server', async () => {
    const response = await server.request('/dev/weather-cache');

    expect(response.status).toBe(404);
  });
});
