import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import importPlugin from 'eslint-plugin-import';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import eslintPluginAstro from 'eslint-plugin-astro';

export default defineConfig(
  js.configs.recommended,
  {
    // Typed rules need parserOptions.projectService, which is only set for these files
    files: ['**/*.{ts,tsx,js,mjs}'],
    extends: [tseslint.configs.recommendedTypeChecked],
  },
  importPlugin.flatConfigs.recommended,
  {
    files: ['**/*.{ts,tsx,js,mjs}'],
    extends: [
      reactHooks.configs.flat['recommended-latest'],
      react.configs.flat.recommended,
      react.configs.flat['jsx-runtime'],
    ],
  },
  eslintPluginAstro.configs['flat/recommended'],
  {
    files: ['**/*.{ts,tsx,js,mjs}'],
    plugins: {
      'jsx-a11y': jsxA11y,
    },
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      // Overrides for compat
      '@typescript-eslint/no-unsafe-enum-comparison': 'warn',
      '@typescript-eslint/no-unsafe-assignment': 'warn',
      '@typescript-eslint/no-redundant-type-constituents': 'warn',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/require-await': 'warn',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/restrict-template-expressions': 'off',
      '@typescript-eslint/no-base-to-string': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
      'react/no-unknown-property': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/immutability': 'warn',

      // Normal rules
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          'argsIgnorePattern': '^_',
          'varsIgnorePattern': '^_',
          'caughtErrorsIgnorePattern': '^_',
        },
      ],
      'indent': [
        2,
        2,
        {
          SwitchCase: 1,
        },
      ],
      'react/jsx-filename-extension': 0,
      'react/react-in-jsx-scope': 0,
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'max-len': [
        2,
        250,
        2,
        {
          'ignoreUrls': true,
          'ignoreComments': true,
        },
      ],
      'arrow-parens': ['error', 'always'],
      'arrow-body-style': [2, 'as-needed'],
      'comma-dangle': [2, 'always-multiline'],
      'import/imports-first': 0,
      'import/newline-after-import': 0,
      'import/no-dynamic-require': 0,
      'import/no-extraneous-dependencies': 0,
      'import/no-named-as-default': 0,
      'import/no-unresolved': [
        'error',
        {
          ignore: ['^virtual:', '.svg', '^astro:'],
        },
      ],
      'import/prefer-default-export': 0,
      'no-param-reassign': [
        'error',
        {
          'props': true,
          'ignorePropertyModificationsFor': ['state', 'draft'],
        },
      ],
      'jsx-a11y/aria-props': 2,
      'jsx-a11y/heading-has-content': 0,
      'import/order': [
        'error',
        {
          'newlines-between': 'always',
          'groups': [
            'builtin',
            'external',
            'internal',
            'unknown',
            'parent',
            'sibling',
            'index',
            'object',
            'type',
          ],
          'alphabetize': {
            'order':
              'asc' /* sort in ascending order. Options: ['ignore', 'asc', 'desc'] */,
            'caseInsensitive': true /* ignore case. Options: [true, false] */,
          },
          'pathGroups': [
            {
              'pattern': 'react',
              'group': 'builtin',
              'position': 'before',
            },
            {
              'pattern': '@cbcradcan/vsix*',
              'group': 'external',
              'position': 'after',
            },
            {
              'pattern': '@cbcradcan/**',
              'group': 'external',
              'position': 'after',
            },
            {
              'pattern': '@vsix*',
              'group': 'external',
              'position': 'after',
            },
            {
              'pattern': '#assets/**',
              'group': 'internal',
              'position': 'after',
            },
            {
              'pattern': '#boot/**',
              'group': 'internal',
              'position': 'after',
            },
            {
              'pattern': '#bff/**',
              'group': 'internal',
              'position': 'after',
            },
            {
              'pattern': '#lib/**',
              'group': 'internal',
              'position': 'after',
            },
            {
              'pattern': '#middlewares/**',
              'group': 'internal',
              'position': 'after',
            },
            {
              'pattern': '#containers/**',
              'group': 'internal',
              'position': 'after',
            },
            {
              'pattern': '#components/**',
              'group': 'internal',
              'position': 'after',
            },
          ],
          'pathGroupsExcludedImportTypes': ['react'],
        },
      ],
      'jsx-a11y/label-has-associated-control': 2,
      'jsx-a11y/mouse-events-have-key-events': 2,
      'jsx-a11y/role-has-required-aria-props': 2,
      'jsx-a11y/role-supports-aria-props': 2,
      'newline-per-chained-call': 0,
      'no-confusing-arrow': 0,
      'no-console': 1,
      'no-use-before-define': 0,
      'prefer-template': 2,
      'class-methods-use-this': 0,
      'react/forbid-prop-types': 0,
      'react/jsx-max-props-per-line': [1, { 'maximum': 1 }],
      'react/jsx-first-prop-new-line': [2, 'multiline'],
      'react/jsx-no-target-blank': 0,
      'react/jsx-sort-props': [
        'error',
        {
          callbacksLast: false,
          shorthandFirst: false,
          shorthandLast: false,
          ignoreCase: false,
          noSortAlphabetically: false,
          reservedFirst: false,
        },
      ],
      'react/require-extension': 0,
      'react/self-closing-comp': 0,
      'react/no-array-index-key': 0,
      'require-yield': 0,
      'import/no-webpack-loader-syntax': 0,
      'react/require-default-props': 0,

      'react/prop-types': 'off',
      'no-shadow': 'off',
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/interface-name-prefix': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      'react/function-component-definition': [
        1,
        {
          'namedComponents': 'arrow-function',
        },
      ],
      '@typescript-eslint/no-empty-interface': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      'import/no-default-export': 0,
      // The import plugin can't parse .d.ts files of dependencies; TypeScript covers these checks
      'import/namespace': 'off',
      'import/default': 'off',
      'import/no-named-as-default-member': 'off',
      'react/display-name': 'off',
      'react/jsx-props-no-spreading': 'off',
      'no-underscore-dangle': 'off',
      'react/state-in-constructor': 0,
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          'js': 'never',
          'ts': 'never',
          'tsx': 'never',
        },
      ],
    },
    settings: {
      'react': {
        'version': '19',
      },
      'import/extensions': ['.js', '.jsx', '.ts', '.tsx', '.astro'],
      'import/resolver': {
        'node': {
          'extensions': ['.ts', '.tsx', '.js', '.astro'],
          'moduleDirectory': ['appOhdio', 'node_modules'],
        },
        'typescript': {
          'project': './tsconfig.json',
        },
      },
    },
  },
  eslintConfigPrettier,
  {
    // Re-enabled after prettier config: import/order autofix leaves blank lines that prettier doesn't clean up
    files: ['**/*.{ts,tsx,js,mjs}'],
    rules: {
      'no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0, maxEOF: 0 }],
    },
  },
  globalIgnores([
    'dist',
    '.astro',
    'tsconfig.json',
    'eslint.config.ts',
  ]),
);
