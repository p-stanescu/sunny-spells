import { server } from '../api-server/server.ts';
import type { ApiServerEnvironment } from '../api-server/types/apiServerEnvironmentTypes.ts';

/*
Default Cloudflare Worker export.

Cloudflare requires the HTTP handler's property key to be named literally
`fetch`, which is already exposed by the Hono server as a method.
*/
export default server satisfies ExportedHandler<ApiServerEnvironment>;
