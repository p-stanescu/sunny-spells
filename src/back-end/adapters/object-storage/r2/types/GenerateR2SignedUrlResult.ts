import type { z } from 'zod';

import type { R2SignedUrlResponseSchema } from '../validation-schemas/R2SignedUrlResponseSchema.ts';

export type GenerateR2SignedUrlResult = Readonly<
  z.infer<typeof R2SignedUrlResponseSchema>
>;
