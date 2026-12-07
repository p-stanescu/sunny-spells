import { securityHeadersConfiguration } from './securityHeadersConfiguration.ts';

export function createSecurityHeaders(
  mode: 'development' | 'production',
  connectionOrigins: string[] = [],
): Record<string, string> {
  const headers: Record<string, string> = {
    ...securityHeadersConfiguration.headers,
  };
  const policy = securityHeadersConfiguration.contentSecurityPolicy;
  const contentSecurityPolicy = {
    ...policy,
    'connect-src': [...policy['connect-src'], ...connectionOrigins],
  };

  if (mode === 'development') {
    // Vite injects scripts and styles and uses a WebSocket for live reload.
    contentSecurityPolicy['script-src'] = [
      ...policy['script-src'],
      "'unsafe-inline'",
    ];
    contentSecurityPolicy['style-src'] = [
      ...policy['style-src'],
      "'unsafe-inline'",
    ];
    contentSecurityPolicy['connect-src'].push('ws://localhost:*');
    // Local development uses HTTP.
    delete headers['Strict-Transport-Security'];
  }

  const directives = Object.entries(contentSecurityPolicy).map(
    ([directive, sources]) => `${directive} ${sources.join(' ')}`,
  );
  headers['Content-Security-Policy'] = directives.join('; ');

  return headers;
}
