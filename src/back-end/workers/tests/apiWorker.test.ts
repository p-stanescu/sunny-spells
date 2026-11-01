import { describe, expect, it } from 'vitest';

import { server } from '../../api-server/server.ts';
import cloudflareApiWorker from '../apiWorker.ts';

describe('apiWorker unit test cases', () => {
  it('should expose the Hono server as the default Cloudflare Worker export', () => {
    expect(cloudflareApiWorker).toBe(server);
  });
});
