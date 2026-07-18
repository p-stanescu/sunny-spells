import prettier from 'eslint-config-prettier';
import sonarjs from 'eslint-plugin-sonarjs';
import tseslint from 'typescript-eslint';

export const ignoredPathsConfig = {
  ignores: [
    'node_modules/**',
    'dist/**',
    'coverage/**',
    '.vite-cache/**',
    '.wrangler/**',
    'src/front-end/routeTree.gen.ts',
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
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-unused-vars': 'error',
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

    'padding-line-between-statements': [
      'warn',
      { blankLine: 'always', prev: 'const', next: 'const' },
      { blankLine: 'always', prev: 'let', next: 'let' },
      { blankLine: 'always', prev: 'var', next: 'var' },
    ],
  },
};

export const prettierConfig = prettier;
