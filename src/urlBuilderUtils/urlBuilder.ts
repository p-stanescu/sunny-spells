/**
Constructs a URL from a base string and a map of query parameters.

@param base - The base URL string (e.g. 'https://api.example.com/v1/search').
@param params - Query parameters to append to the URL.
@returns A URL with the given parameters set.
@throws {TypeError} If the base string is not a valid URL.
*/

export function buildUrl(base: string, params: Record<string, string>): URL {
  const url = new URL(base);

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  return url;
}
