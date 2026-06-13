import { assert, describe, expect, it } from 'vitest';
import { z } from 'zod';

import { validate } from '../validate.ts';

const TestSchema = z.object({
  name: z.string(),
  age: z.number(),
});

describe('validate', () => {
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
});
