import { en } from 'zod/locales';
import { type $ZodType, safeParse } from 'zod/v4/core';

import { formatZodError } from '../formatting/formatZodError.ts';
import { failure, success } from '../result/result.ts';
import type { Result } from '../result/types/resultTypes.ts';

const validationErrorMessages = en();

/**
Validates unknown data against a Zod schema, returning a typed Result.

@param schema - The Zod schema to validate against.
@param data - The unknown data to validate.
@returns A Success containing the parsed typed value, or a Failure containing
a formatted Error describing the validation issues.
*/
export const validate = <T>(
  schema: $ZodType<T>,
  data: unknown,
): Result<T, Error> => {
  const parsed = safeParse(schema, data, {
    error: validationErrorMessages.localeError,
  });

  if (parsed.success === false) {
    const validationError = new Error(formatZodError(parsed.error));

    return failure(validationError);
  }

  return success(parsed.data);
};
