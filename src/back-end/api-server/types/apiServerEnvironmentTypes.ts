import type { GenerateSignedAssetUrlEnvironment } from '../../application/generate-signed-asset-url/types/generateSignedAssetUrlTypes.ts';

/**
 * Cloudflare Worker variables and secrets used by the API server.
 */
export type ApiServerEnvironment = GenerateSignedAssetUrlEnvironment &
  Readonly<{ FRONTEND_ORIGIN: string }>;
