import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import { version as reactVersion } from 'react';

export const frontendIgnoredPathsConfig = {
  ignores: ['src/front-end/routeTree.gen.ts'],
};

export const frontendTypeScriptConfig = {
  files: ['src/front-end/**/*.ts', 'src/front-end/**/*.tsx'],
  languageOptions: {
    globals: {
      ...globals.browser,
    },
  },
  plugins: {
    'react-hooks': reactHooks,
  },
  rules: {
    ...reactHooks.configs.recommended.rules,
  },
};

export const frontendReactConfig = {
  files: ['src/front-end/**/*.tsx'],
  plugins: {
    react,
    'react-refresh': reactRefresh,
  },
  settings: {
    react: {
      // The plugin's 'detect' mode uses an API removed in ESLint 10.
      version: reactVersion,
    },
  },
  rules: {
    ...react.configs.flat.recommended.rules,
    ...react.configs.flat['jsx-runtime'].rules,

    // React rules
    '@typescript-eslint/explicit-function-return-type': 'off',
    'react/display-name': 'off',
    'react/prop-types': 'off',

    // React refresh rules
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
};
