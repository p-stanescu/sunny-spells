// import { logger } from '../../../logger-utils/createLogger.ts';

import type { Result } from '../../../result-utils/result.ts';

import type {
  GenerateSignedAssetUrlArgs,
  GenerateSignedAssetUrlResult,
} from './types/generateSignedAssetUrlTypes.ts';

/**
 * Coordinates the generation of a temporary signed URL for an application
 * asset.
 *
 * @param args - The data asset for which access is requested.
 * @returns A result containing the signed URL and its expiry, or an error.
 */
export async function generateSignedAssetUrl({
  asset,
}: GenerateSignedAssetUrlArgs): Promise<
  Result<GenerateSignedAssetUrlResult, unknown>
> {
  throw new Error(`Signed URL generation is not implemented for ${asset}`);
}
