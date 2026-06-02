import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { formatZodError } from '../formatZodError.ts';

const TestSchema = z.object({
  name: z.string(),
  age: z.number(),
});

describe('formatZodError', () => {
  it('should format a single issue', () => {
    const result = TestSchema.safeParse({ name: 123, age: 25 });

    /*
    The "assert" is used here instead of expect because it narrows the TypeScript type of result.

    Without it, TypeScript cannot guarantee that result.success is
    false, and will not allow access to result.error on the next line.
    */

    assert(result.success === false);

    expect(formatZodError(result.error)).toBe(
      'name: Invalid input: expected string, received number',
    );
  });

  it('should format multiple issues separated by a comma', () => {
    const result = TestSchema.safeParse({ name: 123, age: 'old' });

    assert(result.success === false);

    expect(formatZodError(result.error)).toBe(
      'name: Invalid input: expected string, received number, age: Invalid input: expected number, received string',
    );
  });

  it('should format a nested path issue', () => {
    const NestedSchema = z.object({ user: z.object({ age: z.number() }) });

    const result = NestedSchema.safeParse({ user: { age: 'old' } });

    assert(result.success === false);

    expect(formatZodError(result.error)).toBe(
      'user.age: Invalid input: expected number, received string',
    );
  });

  it('should format an array index issue', () => {
    const ArraySchema = z.object({ tags: z.array(z.string()) });

    const result = ArraySchema.safeParse({ tags: ['valid', 123] });

    assert(result.success === false);

    expect(formatZodError(result.error)).toBe(
      'tags.1: Invalid input: expected string, received number',
    );
  });

  it('should return a formatted string for a valid error with one issue', () => {
    const result = TestSchema.safeParse({ name: 'John', age: 'thirty' });

    assert(result.success === false);

    expect(formatZodError(result.error)).toBe(
      'age: Invalid input: expected number, received string',
    );
  });
});
