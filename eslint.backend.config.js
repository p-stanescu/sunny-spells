import { commonTypeScriptConfig } from './eslint.common.config.js';

export const backendTypeScriptConfig = {
  ...commonTypeScriptConfig,
  files: [
    'src/back-end/**/*.ts',
    'src/logger-utils/**/*.ts',
    'src/result-utils/**/*.ts',
    'src/formatting-utils/**/*.ts',
    'src/url-builder-utils/**/*.ts',
    'src/validation-utils/**/*.ts',
  ],
};
