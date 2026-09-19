import type { CreateExpiryDateArgs } from './types/generateSignedAssetUrlTypes.ts';

/**
 * Calculates an absolute expiry date from an issue date and a lifetime in
 * seconds.
 *
 * @returns The expiry date as an ISO 8601 string.
 */
export function createExpiryDate({
  issuedAt,
  expiresInSeconds,
}: CreateExpiryDateArgs): string {
  const expiryDate = new Date(
    issuedAt.getTime() + expiresInSeconds * 1_000,
  ).toISOString();

  return expiryDate;
}
