import winston, { type Logger as WinstonLogger } from 'winston';

export interface Logger {
  info(message: string, meta?: Record<string, unknown>): void;
  error(message: string, meta?: Record<string, unknown>): void;
  warn(message: string, meta?: Record<string, unknown>): void;
}

/**
Creates a logger that outputs to the console in JSON format with timestamps.

@returns A Logger instance that writes to the console.
*/
export function createLogger(): Logger {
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
