/** Validates the exact browser origin permitted to read API responses. */
export function getFrontendOrigin(value: unknown): string {
  const message =
    'FRONTEND_ORIGIN must be an HTTPS origin without a path, query, or credentials (HTTP localhost is allowed for development).';

  if (typeof value !== 'string') {
    throw new Error(message);
  }

  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw new Error(message);
  }

  const secure = url.protocol === 'https:';

  const local = url.protocol === 'http:' && url.hostname === 'localhost';

  if ((!secure && !local) || value !== url.origin) {
    throw new Error(message);
  }

  return url.origin;
}
