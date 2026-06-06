import ky from 'ky';
import type { HttpClient, HttpClientOptions } from './httpClient.ts';

export const kyHttpClient: HttpClient = {
  get: <T>(url: string, options?: HttpClientOptions): Promise<T> => {
    const response = ky.get(url, { searchParams: options?.searchParams });

    if (options?.validationSchema) {
      return response.json(options.validationSchema) as Promise<T>;
    }

    return response.json() as Promise<T>;
  },
};
