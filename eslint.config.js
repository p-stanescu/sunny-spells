import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import sonarjs from 'eslint-plugin-sonarjs';
import tseslint from 'typescript-eslint';

import {
  frontendIgnoredPathsConfig,
  frontendReactConfig,
  frontendTypeScriptConfig,
} from './eslint.frontend.config.js';

export default [
  // Generated output and caches.
  {
    ignores: [
      // Build output.
      'dist/**',
      'dist-workers/**',

      // Test output.
      'coverage/**',
      'playwright-report/**',
      'test-results/**',

      // Tool caches.
      '.vite-cache/**',
      '.wrangler/**',
      '.tanstack/**',
    ],
  },

  // Recommended JavaScript and TypeScript rules.
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Shared frontend and backend rules.
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { sonarjs },
    rules: {
      // Imports.
      'no-duplicate-imports': 'error',

      // TypeScript function signatures.
      '@typescript-eslint/explicit-function-return-type': 'error',

      // Function size and parameters.
      'max-params': ['warn', 4],
      'max-statements': ['warn', 30],
      'max-lines-per-function': [
        'warn',
        { max: 200, skipBlankLines: true, skipComments: true },
      ],

      // Nesting and complexity.
      'max-depth': ['warn', 4],
      complexity: ['error', { max: 10 }],
      'sonarjs/cognitive-complexity': ['warn', 20],

      'padding-line-between-statements': [
        'warn',
        { blankLine: 'always', prev: 'const', next: 'const' },
        { blankLine: 'always', prev: 'let', next: 'let' },
        { blankLine: 'always', prev: 'var', next: 'var' },
      ],
    },
  },

  // Keep test fixtures and helpers out of application and Worker bundles.
  // Tests and test helpers can still import each other and production code.
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['**/tests/**', '**/*-tests/**', '**/*.{test,spec}.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/tests/**', '**/*-tests/**'],
              message:
                'Production code must not import test fixtures or helpers.',
            },
          ],
        },
      ],
    },
  },

  // Frontend specific settings and React overrides.
  frontendIgnoredPathsConfig,
  frontendTypeScriptConfig,
  frontendReactConfig,

  // Formatting: keep this to disable rules that conflict with Prettier.
  prettier,
];
