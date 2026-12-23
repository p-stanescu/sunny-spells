import { afterEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../createLogger.ts';

describe('application logger', () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([
    ['info', undefined],
    ['warn', undefined],
    ['error', { code: 500 }],
  ] as const)('writes to console.%s', (level, metadata) => {
    const output = vi.spyOn(console, level).mockImplementation(() => {});

    logger[level]('Weather update', metadata);

    expect(output).toHaveBeenCalledWith({
      level,
      message: 'Weather update',
      timestamp: expect.any(String),
      ...metadata,
    });
  });
});
