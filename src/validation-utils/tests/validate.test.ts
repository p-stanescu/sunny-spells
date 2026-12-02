import { assert, describe, expect, it } from 'vitest';
import { z } from 'zod';
import * as mini from 'zod/mini';

import { validate } from '../validate.ts';

const TestSchema = z.object({
  name: z.string(),
  age: z.number(),
});

describe('validate', () => {
  const miniTestSchema = mini.object({ name: mini.string() });

  it('should return a success result with parsed data when data is valid', () => {
    const data = { name: 'Alice', age: 30 };

    const result = validate(TestSchema, data);

    assert(result.ok === true);
    expect(result.value).toEqual(data);
  });

  it('should return a failure result when data is invalid', () => {
    const result = validate(TestSchema, { name: 123, age: 30 });

    assert(result.ok === false);
    expect(result.error).toBeInstanceOf(Error);
  });

  it('should return a failure result when data is missing required fields', () => {
    const result = validate(TestSchema, { name: 'Alice' });

    assert(result.ok === false);
    expect(result.error).toBeInstanceOf(Error);
  });

  it('should return a failure result when data is null', () => {
    const result = validate(TestSchema, null);

    assert(result.ok === false);
    expect(result.error).toBeInstanceOf(Error);
  });

  it('should work with different schema types', () => {
    const result = validate(z.string(), 'hello');

    assert(result.ok === true);
    expect(result.value).toBe('hello');
  });

  it('returns parsed data from a Zod Mini schema', () => {
    const expectedValidatedData = { name: 'Alice' };

    const actualResult = validate(miniTestSchema, expectedValidatedData);

    assert(actualResult.ok === true);
    expect(actualResult.value).toEqual(expectedValidatedData);
  });

  it('returns the field path and English error message for invalid Zod Mini data', () => {
    const actualResult = validate(miniTestSchema, { name: 123 });

    assert(actualResult.ok === false);
    expect(actualResult.error.message).toBe(
      'name: Invalid input: expected string, received number',
    );
  });
});
