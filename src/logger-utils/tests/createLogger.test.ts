import { describe, expect, it, vi } from 'vitest';

import { logger } from '../createLogger.ts';

describe('application logger', () => {
  it('should call info with a message', () => {
    const spy = vi.spyOn(logger, 'info');

    logger.info('test message');

    expect(spy).toHaveBeenCalledWith('test message');
  });

  it('should call error with a message and meta', () => {
    const spy = vi.spyOn(logger, 'error');

    logger.error('something went wrong', { code: 500 });

    expect(spy).toHaveBeenCalledWith('something went wrong', { code: 500 });
  });

  it('should call warn with a message', () => {
    const spy = vi.spyOn(logger, 'warn');

    logger.warn('this is a warning');

    expect(spy).toHaveBeenCalledWith('this is a warning');
  });
});
