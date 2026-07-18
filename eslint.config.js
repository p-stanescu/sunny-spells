import {
  ignoredPathsConfig,
  prettierConfig,
  recommendedTypeScriptConfigs,
} from './eslint.common.config.js';
import { backendTypeScriptConfig } from './eslint.backend.config.js';
import {
  frontendReactConfig,
  frontendTypeScriptConfig,
} from './eslint.frontend.config.js';

export default [
  ignoredPathsConfig,

  // Recommended TypeScript rules (ref: https://typescript-eslint.io/getting-started/)
  ...recommendedTypeScriptConfigs,

  // Frontend TypeScript rules inherit the common TypeScript rules and scope them to frontend-owned files.
  frontendTypeScriptConfig,

  // Backend TypeScript rules inherit the common TypeScript rules and scope them to backend-owned files.
  backendTypeScriptConfig,

  // Recommended React rules
  frontendReactConfig,

  // Turns off all rules that are unnecessary or might conflict with Prettier (ref: https://github.com/prettier/eslint-config-prettier)
  prettierConfig,
];
