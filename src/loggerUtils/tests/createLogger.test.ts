import { describe, expect, it, vi } from 'vitest';

import { createLogger } from '../createLogger.ts';

describe('createLogger', () => {
  it('should return a logger with info, error and warn methods', () => {
    const logger = createLogger();

    expect(logger.info).toBeTypeOf('function');
    expect(logger.error).toBeTypeOf('function');
    expect(logger.warn).toBeTypeOf('function');
  });

  it('should call info with a message', () => {
    const logger = createLogger();

    const spy = vi.spyOn(logger, 'info');

    logger.info('test message');

    expect(spy).toHaveBeenCalledWith('test message');
  });

  it('should call error with a message and meta', () => {
    const logger = createLogger();

    const spy = vi.spyOn(logger, 'error');

    logger.error('something went wrong', { code: 500 });

    expect(spy).toHaveBeenCalledWith('something went wrong', { code: 500 });
  });

  it('should call warn with a message', () => {
    const logger = createLogger();

    const spy = vi.spyOn(logger, 'warn');

    logger.warn('this is a warning');

    expect(spy).toHaveBeenCalledWith('this is a warning');
  });
});
