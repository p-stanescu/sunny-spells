import {
  ignoredPathsConfig,
  prettierConfig,
  recommendedTypeScriptConfigs,
} from './eslint.common.config.js';
import { backendTypeScriptConfig } from './eslint.backend.config.js';
import {
  frontendIgnoredPathsConfig,
  frontendReactConfig,
  frontendTypeScriptConfig,
} from './eslint.frontend.config.js';

export default [
  // Shared exclusions and recommended TypeScript rules.
  ignoredPathsConfig,
  ...recommendedTypeScriptConfigs,

  // Backend rules, including shared utilities.
  backendTypeScriptConfig,

  // Frontend exclusions and TypeScript rules, followed by React overrides.
  frontendIgnoredPathsConfig,
  frontendTypeScriptConfig,
  frontendReactConfig,

  // Keep last so Prettier disables conflicting formatting rules.
  prettierConfig,
];
