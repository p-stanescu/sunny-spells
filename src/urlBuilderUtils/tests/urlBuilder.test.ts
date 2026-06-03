import { describe, expect, it } from 'vitest';

import { buildUrl } from '../urlBuilder.ts';

describe('buildUrl', () => {
  it('should build a url with no params', () => {
    const url = buildUrl('https://example.com', {});

    expect(url.toString()).toBe('https://example.com/');
  });

  it('should build a url with a single param', () => {
    const url = buildUrl('https://example.com', { name: 'Alice' });

    expect(url.toString()).toBe('https://example.com/?name=Alice');
  });

  it('should build a url with multiple params', () => {
    const url = buildUrl('https://example.com', { name: 'Alice', age: '30' });

    expect(url.toString()).toBe('https://example.com/?name=Alice&age=30');
  });

  it('should throw when given an invalid base url', () => {
    expect(() => buildUrl('not-a-url', {})).toThrow();
  });
});
