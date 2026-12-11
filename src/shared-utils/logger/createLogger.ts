import type { Logger } from './loggerTypes.ts';

type LogLevel = 'info' | 'warn' | 'error';

/**
 * Creates an application log and sends it to the runtime console.
 *
 * Cloudflare Workers records console output in Workers Logs. The same
 * implementation also works in the local Node.js development server.
 */
function createApplicationLog(
  level: LogLevel,
  message: string,
  metadata: Record<string, unknown> = {},
): void {
  console[level]({
    ...metadata,
    level,
    message,
    timestamp: new Date().toISOString(),
  });
}

export const logger: Logger = {
  info: (message, metadata) => createApplicationLog('info', message, metadata),
  warn: (message, metadata) => createApplicationLog('warn', message, metadata),
  error: (message, metadata) =>
    createApplicationLog('error', message, metadata),
};
