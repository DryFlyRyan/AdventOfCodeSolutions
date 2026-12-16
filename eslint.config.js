import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  {
    ignores: [
      'config/',
      'coverage/',
      'cypress/',
      'dist/',
      'public/',
      'scripts/',
      'test/',
    ],
  },

  // ESLint's own recommended rules: likely bugs, not style.
  js.configs.recommended,

  // TypeScript-aware versions of the recommended rules, for .ts files.
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.recommended],
  },

  // Formatting rules, set up to match the Airbnb style this repo already follows.
  stylistic.configs.customize({
    indent: 2,
    quotes: 'single',
    semi: true,
    jsx: false,
    arrowParens: true,
    braceStyle: '1tbs',
    commaDangle: 'always-multiline',
    quoteProps: 'as-needed',
  }),

  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      // Rules the old .eslintrc.json downgraded to warnings.
      'no-unused-vars': 'warn',
      '@stylistic/arrow-parens': ['warn', 'always'],
      '@stylistic/comma-dangle': ['warn', 'always-multiline'],
      // Allow a multi-line if condition to close with `) {` on its own line.
      '@stylistic/list-style': ['error', { overrides: { IfStatement: 'off' } }],
      '@stylistic/indent': ['warn', 2, { SwitchCase: 1 }],
      '@stylistic/max-len': ['warn', { code: 120, ignoreComments: true }],
      '@stylistic/no-trailing-spaces': 'warn',
      '@stylistic/semi': ['warn', 'always'],
    },
  },

  // In .ts files the TypeScript version of no-unused-vars replaces the core rule.
  {
    files: ['**/*.ts'],
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
    },
  },
);
