import type { FormatToAwsDateArgs } from './types/generateSignedAssetUrlTypes.ts';

/**
 * Formats an issue date for an AWS Signature Version 4 request.
 *
 * @returns The date in the `yyyyMMdd'T'HHmmss'Z'` AWS format.
 */
export function formatToAwsDate({ issuedAt }: FormatToAwsDateArgs): string {
  const awsDate = issuedAt.toISOString().replace(/[:-]|\.\d{3}/g, '');

  return awsDate;
}
