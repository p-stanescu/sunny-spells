import { assert, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';

import * as formatZodErrorModule from '../../formattingUtils/formatZodError.ts';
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
    vi.spyOn(formatZodErrorModule, 'formatZodError').mockReturnValue(
      'name: expected string, received number',
    );

    const result = validate(TestSchema, { name: 123, age: 30 });

    assert(result.ok === false);
    expect(result.error).toBeInstanceOf(Error);
    expect(result.error.message).toBe('name: expected string, received number');
  });

  it('should return a failure result when data is missing required fields', () => {
    vi.spyOn(formatZodErrorModule, 'formatZodError').mockReturnValue(
      'age: Required',
    );

    const result = validate(TestSchema, { name: 'Alice' });

    assert(result.ok === false);
    expect(result.error).toBeInstanceOf(Error);
    expect(result.error.message).toBe('age: Required');
  });

  it('should return a failure result when data is null', () => {
    vi.spyOn(formatZodErrorModule, 'formatZodError').mockReturnValue(
      'Invalid input: expected object, received null',
    );

    const result = validate(TestSchema, null);

    assert(result.ok === false);
    expect(result.error).toBeInstanceOf(Error);
  });

  it('should work with different schema types', () => {
    const StringSchema = z.string();

    const result = validate(StringSchema, 'hello');

    assert(result.ok === true);
    expect(result.value).toBe('hello');
  });
});
