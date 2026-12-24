import type { ProxyOptions } from 'vite';

async function fetchLocalSignedUrl(
  workerRequest: string | URL | Request,
  requestOptions?: RequestInit,
): Promise<Response> {
  const workerResponse = await fetch(workerRequest, requestOptions);

  const signedUrlJson = await workerResponse.text();

  const { origin } = new URL(workerResponse.url);

  // Keep phones on Vite's origin when they download the signed path.
  const proxyResponse = new Response(
    signedUrlJson.replace(origin, ''),
    workerResponse,
  );

  proxyResponse.headers.delete('content-length');
  return proxyResponse;
}

export function createLocalProxies(
  apiBasePath: string,
  backendPort: string,
): Record<string, string | ProxyOptions> {
  const localWorkerOrigin = `http://127.0.0.1:${backendPort}`;

  // Vite uses the first matching path, so the signing route comes first.
  return {
    [`${apiBasePath}/r2-signed-url`]: {
      target: localWorkerOrigin,
      headers: { 'accept-encoding': 'identity' },
      fetch: fetchLocalSignedUrl,
    },
    [apiBasePath]: localWorkerOrigin,
    '/cdn-cgi/local/r2/s3/sunny-spells-local/': localWorkerOrigin,
  };
}
