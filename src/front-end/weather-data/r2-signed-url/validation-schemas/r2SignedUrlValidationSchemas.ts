import { z } from 'zod';

export const r2SignedUrlResponseSchema = z.object({
  url: z.string(),
  expiresAt: z.string().optional(),
});
