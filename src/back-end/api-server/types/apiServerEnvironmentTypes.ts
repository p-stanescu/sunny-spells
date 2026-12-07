import type { GenerateR2SignedUrlEnvironment } from '../../adapters/object-storage/r2/types/r2StorageTypes.ts';

/**
 * Cloudflare Worker variables and secrets used by the API server.
 */
export type ApiServerEnvironment = GenerateR2SignedUrlEnvironment &
  Readonly<{
    API_BASE_PATH: string;
    FRONTEND_ORIGIN: string;
  }>;
