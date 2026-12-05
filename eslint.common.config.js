import prettier from 'eslint-config-prettier';
import sonarjs from 'eslint-plugin-sonarjs';
import tseslint from 'typescript-eslint';

export const ignoredPathsConfig = {
  ignores: [
    'dist/**',
    'dist-workers/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    '.vite-cache/**',
    '.wrangler/**',
    '.tanstack/**',
  ],
};

export const recommendedTypeScriptConfigs = tseslint.configs.recommended;

export const commonTypeScriptConfig = {
  plugins: {
    sonarjs,
  },
  rules: {
    'no-duplicate-imports': 'error',

    // Typescript rules
    '@typescript-eslint/explicit-function-return-type': 'error',

    // Function size rules
    'max-depth': ['warn', 4],
    'max-params': ['warn', 4],
    'max-statements': ['warn', 30],
    'max-lines-per-function': [
      'warn',
      { max: 200, skipBlankLines: true, skipComments: true },
    ],

    // Complexity rules
    complexity: ['error', { max: 10 }],
    'sonarjs/cognitive-complexity': ['warn', 20],
  },
};

export const prettierConfig = prettier;
