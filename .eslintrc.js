module.exports = {
  root: true,
  extends: ['eslint:recommended'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  env: {
    'react-native/react-native': true,
    jest: true,
    es2021: true,
    browser: true,
  },
  plugins: ['@typescript-eslint', 'react', 'react-native'],
  rules: {
    'no-console': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
    'no-unused-vars': 'off',
    'no-undef': 'off',
    'no-control-regex': 'off',
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
