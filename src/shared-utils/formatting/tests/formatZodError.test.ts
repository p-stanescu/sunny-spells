import { expect, it } from 'vitest';
import { ZodError } from 'zod';

import { formatZodError } from '../formatZodError.ts';

it('joins issues with their field paths and array indices', () => {
  const error = new ZodError([
    { code: 'custom', path: ['name'], message: 'Required' },
    { code: 'custom', path: ['points', 0, 'lat'], message: 'Out of range' },
  ]);

  expect(formatZodError(error)).toBe(
    'name: Required, points.0.lat: Out of range',
  );
});
