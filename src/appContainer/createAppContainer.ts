import { createLogger } from '../loggerUtils/createLogger.ts';
import { type Logger } from '../loggerUtils/loggerTypes.ts';

export interface AppContainer {
  logger: Logger;
}

export function createAppContainer(): AppContainer {
  return {
    logger: createLogger(),
  };
}
