import type { ZodType } from 'zod';

import { formatZodError } from '../formatting/formatZodError.ts';
import { failure, success } from '../result/result.ts';
import type { Result } from '../result/types/resultTypes.ts';

/**
Validates unknown data against a Zod schema, returning a typed Result.

@param schema - The Zod schema to validate against.
@param data - The unknown data to validate.
@returns A Success containing the parsed typed value, or a Failure containing
a formatted Error describing the validation issues.
*/
export const validate = <T>(
  schema: ZodType<T>,
  data: unknown,
): Result<T, Error> => {
  const parsed = schema.safeParse(data);

  if (parsed.success === false) {
    const validationError = new Error(formatZodError(parsed.error));

    return failure(validationError);
  }

  return success(parsed.data);
};
