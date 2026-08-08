import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

import { commonTypeScriptConfig } from './eslint.common.config.js';

export const frontendIgnoredPathsConfig = {
  ignores: ['src/front-end/routeTree.gen.ts'],
};

export const frontendTypeScriptConfig = {
  ...commonTypeScriptConfig,
  files: ['src/front-end/**/*.ts', 'src/front-end/**/*.tsx'],
};

export const frontendReactConfig = {
  files: ['**/*.tsx'],
  languageOptions: {
    globals: {
      ...globals.browser,
    },
  },
  plugins: {
    react,
    'react-hooks': reactHooks,
    'react-refresh': reactRefresh,
  },
  settings: {
    react: {
      version: '19.2',
    },
  },
  rules: {
    ...react.configs.flat.recommended.rules,
    ...react.configs.flat['jsx-runtime'].rules,
    ...reactHooks.configs.recommended.rules,

    // React rules
    '@typescript-eslint/explicit-function-return-type': 'off',
    'react/display-name': 'off',
    'react/prop-types': 'off',
    'react/react-in-jsx-scope': 'off',

    // React refresh rules
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
};
