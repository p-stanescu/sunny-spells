import { z } from 'zod';

export const JsonValueSchema: z.ZodType<JsonValue> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(JsonValueSchema),
    z.record(z.string(), JsonValueSchema),
  ]),
);

export const R2ObjectKeySchema = z.string().min(1);

export type R2ObjectKey = z.infer<typeof R2ObjectKeySchema>;

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | readonly JsonValue[]
  | { readonly [key: string]: JsonValue };

export const PutJsonToR2ArgsSchema = z.object({
  bucket: z.custom<R2Bucket>(),
  key: z.string().min(1),
  value: JsonValueSchema,
});

export const PutJsonToR2ResultSchema = z.object({
  key: z.string().min(1),
});

export type PutJsonToR2Args = z.infer<typeof PutJsonToR2ArgsSchema>;

export type PutJsonToR2Result = z.infer<typeof PutJsonToR2ResultSchema>;
