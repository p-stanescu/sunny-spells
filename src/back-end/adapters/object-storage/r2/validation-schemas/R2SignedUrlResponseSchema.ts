import { z } from 'zod';

export const R2SignedUrlResponseSchema = z.object({
  url: z.string(),
  expiresAt: z.iso
    .datetime({ abort: true })
    .refine(
      (expiry) => Date.parse(expiry) > Date.now(),
      'Signed URL has expired',
    ),
});
