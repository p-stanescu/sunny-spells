import { server } from '../api-server/server.ts';
import type { ApiServerEnvironment } from '../api-server/types/apiServerEnvironmentTypes.ts';

/**
 * Cloudflare Worker fetch handler for the Sunny Spells API.
 *
 * Cloudflare supplies the request, environment bindings and execution context.
 * Hono handles the request and returns the matching API response.
 */
export function apiWorker(
  request: Request,
  env: ApiServerEnvironment,
  ctx: ExecutionContext,
): Response | Promise<Response> {
  const apiServer = server.fetch(request, env, ctx);

  return apiServer;
}

/**
 * Default Cloudflare Worker export.
 *
 * Wrangler loads this module and Cloudflare calls its `fetch` handler for
 * incoming HTTP requests.
 */
export default {
  fetch: apiWorker,
} satisfies ExportedHandler<ApiServerEnvironment>;
