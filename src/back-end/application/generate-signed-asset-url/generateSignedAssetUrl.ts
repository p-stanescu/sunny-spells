// import { logger } from '../../../logger-utils/createLogger.ts';

import type { Result } from '../../../result-utils/result.ts';

import type {
  GenerateSignedAssetUrlArgs,
  GenerateSignedAssetUrlResult,
} from './types/generateSignedAssetUrlTypes.ts';

export async function generateSignedAssetUrl({
  asset,
}: GenerateSignedAssetUrlArgs): Promise<
  Result<GenerateSignedAssetUrlResult, unknown>
> {
  throw new Error(`Signed URL generation is not implemented for ${asset}`);
}
