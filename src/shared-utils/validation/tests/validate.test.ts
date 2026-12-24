import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { validate } from '../validate.ts';

describe('validate', () => {
  it('returns the value converted by the schema', () => {
    const result = validate(z.coerce.number(), '42');

    expect(result).toEqual({ ok: true, value: 42 });
  });

  it('returns the field path and English error for invalid data', () => {
    const schema = z.object({ name: z.string() });

    const result = validate(schema, { name: 123 });

    expect(result).toEqual({
      ok: false,
      error: new Error('name: Invalid input: expected string, received number'),
    });
  });
});
