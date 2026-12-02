import * as z from 'zod/mini';

export const R2SignedUrlResponseSchema = z.object({
  url: z.string(),
  expiresAt: z.string(),
});
