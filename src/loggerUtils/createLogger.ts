import winston, { type Logger as WinstonLogger } from 'winston';
import type { Logger } from './loggerTypes.ts';

/**
Creates a logger that outputs to the console in JSON format with timestamps.

@returns A Logger instance that writes to the console.
*/
function createLogger(): Logger {
  const format: WinstonLogger['format'] = winston.format.combine(
    winston.format.colorize({ all: true }),
    winston.format.timestamp(),
    winston.format.simple(),
  );

  const transports: WinstonLogger['transports'] = [
    new winston.transports.Console(),
  ];

  const logger: Logger = winston.createLogger({
    level: 'info',
    format,
    transports,
  });

  return logger;
}

/**
 Singleton logger instance
 */
export const logger = createLogger();
