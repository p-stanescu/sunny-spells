import { ZodType } from 'zod';

import { formatZodError } from '../formattingUtils/formatZodError.ts';
import { type Result, failure, success } from '../resultUtils/result.ts';

export const validate = <T>(
  schema: ZodType<T>,
  data: unknown,
): Result<T, Error> => {
  const parsed = schema.safeParse(data);

  if (!parsed.success) {
    return failure(new Error(formatZodError(parsed.error)));
  }

  return success(parsed.data);
};
