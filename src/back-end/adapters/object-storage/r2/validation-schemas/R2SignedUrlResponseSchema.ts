import { z } from 'zod';

export const R2SignedUrlResponseSchema = z.object({
  url: z.string(),
  expiresAt: z.string(),
});
