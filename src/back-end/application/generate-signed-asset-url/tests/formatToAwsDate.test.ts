import { describe, expect, it } from 'vitest';

import { formatToAwsDate } from '../formatToAwsDate.ts';

describe('formatToAwsDate', () => {
  it('should format the issue date for an AWS Signature Version 4 request', () => {
    const awsDate = formatToAwsDate({
      issuedAt: new Date('2026-08-14T12:34:56.789Z'),
    });

    expect(awsDate).toBe('20260814T123456Z');
  });

  it('should not modify the issue date', () => {
    const issuedAt = new Date('2026-08-14T12:34:56.789Z');

    formatToAwsDate({ issuedAt });

    expect(issuedAt.toISOString()).toBe('2026-08-14T12:34:56.789Z');
  });
});
