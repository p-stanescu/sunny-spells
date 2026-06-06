import { kyHttpClient } from '../httpClient/kyHTTPClientAdapter.ts';
import { createLogger } from '../loggerUtils/createLogger.ts';
import { type Logger } from '../loggerUtils/loggerTypes.ts';

import type { HttpClient } from '../httpClient/httpClient.ts';

export interface AppContainer {
  logger: Logger;
  httpClient: HttpClient;
}

export function createAppContainer(): AppContainer {
  return {
    logger: createLogger(),
    httpClient: kyHttpClient,
  };
}
