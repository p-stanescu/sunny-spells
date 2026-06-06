import type { ZodType } from 'zod';

export type HttpClientOptions = {
  searchParams?: Record<string, string>;
  validationSchema?: ZodType;
};

export type HttpClient = {
  get<T>(url: string, options?: HttpClientOptions): Promise<T>;
};
