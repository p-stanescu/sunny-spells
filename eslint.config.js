import prettier from 'eslint-config-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import sonarjs from 'eslint-plugin-sonarjs';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'coverage/**',
      '.vite-cache/**',
      '.wrangler/**',
      'src/front-end/routeTree.gen.ts',
    ],
  },

  // Recommended TypeScript rules (ref: https://typescript-eslint.io/getting-started/)
  ...tseslint.configs.recommended,

  // Optional stricter rules
  {
    files: ['**/*.ts', '**/*.tsx'],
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
  },

  // Recommended React rules
  {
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
  },

  // Turns off all rules that are unnecessary or might conflict with Prettier (ref: https://github.com/prettier/eslint-config-prettier)
  prettier,
];
