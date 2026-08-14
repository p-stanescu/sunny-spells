import { z } from 'zod';

import {
  type JsonValue,
  JsonValueSchema,
  R2ObjectKeySchema,
} from '../../../../object-storage/r2/validation-schemas/r2StorageValidationSchemas.ts';

export const PutJsonToLocalFileArgsSchema = z.object({
  bucket: z.unknown(),
  key: R2ObjectKeySchema,
  value: JsonValueSchema,
});

export const PutJsonToLocalFileResultSchema = z.object({
  key: R2ObjectKeySchema,
  filePath: z.string().min(1),
});

export type PutJsonToLocalFileArgs = z.infer<
  typeof PutJsonToLocalFileArgsSchema
> & {
  value: JsonValue;
};

export type PutJsonToLocalFileResult = z.infer<
  typeof PutJsonToLocalFileResultSchema
>;
