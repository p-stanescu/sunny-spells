import { describe, expect, it } from 'vitest';

import { getExpiryDate } from '../getExpiryDate.ts';

describe('getExpiryDate', () => {
  it('should add the lifetime in seconds to the issue date', () => {
    const expiresAt = getExpiryDate({
      issuedAt: new Date('2026-08-13T12:00:00.000Z'),
      expiresInSeconds: 21_600,
    });

    expect(expiresAt).toBe('2026-08-13T18:00:00.000Z');
  });

  it('should not modify the issue date', () => {
    const issuedAt = new Date('2026-08-13T12:00:00.000Z');

    getExpiryDate({
      issuedAt,
      expiresInSeconds: 21_600,
    });

    expect(issuedAt.toISOString()).toBe('2026-08-13T12:00:00.000Z');
  });
});
