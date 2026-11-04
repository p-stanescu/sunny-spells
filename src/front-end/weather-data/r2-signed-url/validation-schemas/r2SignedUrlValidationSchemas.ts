import { z } from 'zod';
import type { GenerateR2SignedUrlResult } from '../../../../back-end/adapters/object-storage/r2/types/GenerateR2SignedUrlResult.ts';

export const r2SignedUrlResponseSchema = z.object({
  url: z.string(),
  expiresAt: z.string(),
}) satisfies z.ZodType<GenerateR2SignedUrlResult>;
