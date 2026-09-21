import fileSystem from 'node:fs/promises';

function isFileNotFoundError(error: unknown): error is NodeJS.ErrnoException {
  const fileSystemError = error as NodeJS.ErrnoException;

  const isFileNotFound = fileSystemError.code === 'ENOENT';

  return isFileNotFound;
}

export async function checkFileExists(filePath: string): Promise<boolean> {
  try {
    await fileSystem.access(filePath);

    return true;
  } catch (error: unknown) {
    if (isFileNotFoundError(error)) {
      return false;
    }

    throw error;
  }
}
