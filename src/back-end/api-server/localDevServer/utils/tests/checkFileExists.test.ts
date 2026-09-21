import fileSystem from 'node:fs/promises';

import { beforeEach, describe, expect, it, vi } from 'vitest';

import { checkFileExists } from '../checkFileExists.ts';

vi.mock('node:fs/promises', () => ({
  default: {
    access: vi.fn(),
  },
}));

function createFileSystemError(code: string): NodeJS.ErrnoException {
  return Object.assign(new Error(`File system error: ${code}`), { code });
}

describe('checkFileExists', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns true when the file can be accessed', async () => {
    vi.mocked(fileSystem.access).mockResolvedValue(undefined);

    await expect(checkFileExists('weatherDataCache.json')).resolves.toBe(true);
  });

  it('returns false when the file does not exist', async () => {
    vi.mocked(fileSystem.access).mockRejectedValue(
      createFileSystemError('ENOENT'),
    );

    await expect(checkFileExists('weatherDataCache.json')).resolves.toBe(false);
  });

  it('rethrows unexpected file system errors', async () => {
    const error = createFileSystemError('EACCES');

    vi.mocked(fileSystem.access).mockRejectedValue(error);

    await expect(checkFileExists('weatherDataCache.json')).rejects.toBe(error);
  });
});
