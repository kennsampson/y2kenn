import js from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [
  { ignores: ['assets', 'dist', 'public'] },
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    ...react.configs.flat.recommended,
    languageOptions: {
      ...react.configs.flat.recommended.languageOptions,
      globals: globals.browser,
    },
    settings: { react: { version: 'detect' } },
  },
  { files: ['src/**/*.{js,jsx}'], ...react.configs.flat['jsx-runtime'] },
  { files: ['src/**/*.{js,jsx}'], ...jsxA11y.flatConfigs.recommended },
  { files: ['src/**/*.{js,jsx}'], ...reactHooks.configs.flat.recommended },
  {
    files: ['src/**/*.{js,jsx}'],
    rules: {
      'react/prop-types': 'off',
      // Scrolling code samples have to be reachable by keyboard.
      'jsx-a11y/no-noninteractive-tabindex': ['error', { roles: ['region'] }],
    },
  },
  {
    files: ['*.config.js', 'scripts/**/*.mjs'],
    languageOptions: { globals: globals.node },
  },
];
