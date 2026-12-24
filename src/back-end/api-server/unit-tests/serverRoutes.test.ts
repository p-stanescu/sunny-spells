import { describe, expect, it } from 'vitest';

import { server } from '../server.ts';
import type { ApiServerEnvironment } from '../types/apiServerEnvironmentTypes.ts';

describe('local development routes', () => {
  it('should not include local development routes in the Worker server', async () => {
    const testEnvironment: Pick<ApiServerEnvironment, 'FRONTEND_ORIGIN'> = {
      FRONTEND_ORIGIN: 'https://sunny-spells.pages.dev',
    };

    const response = await server.request(
      `${process.env.API_BASE_PATH}/weather-cache`,
      undefined,
      testEnvironment,
    );

    expect(response.status).toBe(404);
  });
});
