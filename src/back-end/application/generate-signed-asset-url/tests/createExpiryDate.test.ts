import { describe, expect, it } from 'vitest';

import { createExpiryDate } from '../createExpiryDate.ts';

describe('createExpiryDate', () => {
  it('should add the lifetime in seconds to the issue date', () => {
    const expiresAt = createExpiryDate({
      issuedAt: new Date('2026-08-13T12:00:00.000Z'),
      expiresInSeconds: 21_600,
    });

    expect(expiresAt).toBe('2026-08-13T18:00:00.000Z');
  });

  it('should not modify the issue date', () => {
    const issuedAt = new Date('2026-08-13T12:00:00.000Z');

    createExpiryDate({
      issuedAt,
      expiresInSeconds: 21_600,
    });

    expect(issuedAt.toISOString()).toBe('2026-08-13T12:00:00.000Z');
  });
});
