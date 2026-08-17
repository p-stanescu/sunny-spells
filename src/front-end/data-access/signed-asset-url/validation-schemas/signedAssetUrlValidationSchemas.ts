import { z } from 'zod';

export const signedAssetUrlResponseSchema = z.object({
  url: z.string(),
  expiresAt: z.string().optional(),
});
