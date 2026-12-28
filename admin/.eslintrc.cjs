module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'react', 'react-hooks'],
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:@typescript-eslint/recommended',
    'eslint-config-prettier'
  ],
  settings: {
    react: {
      version: 'detect'
    }
  },
  env: {
    browser: true,
    es2021: true,
    jest: true
  },
  ignorePatterns: ['dist', 'build', 'vite.config.*'],
  rules: {
    'react/react-in-jsx-scope': 'off',
    // Props are typed with TypeScript.
    'react/prop-types': 'off',
    // Named one by one: the plugin's "recommended" set also holds the React
    // Compiler rules since version 7, and this app does not use the compiler.
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    // An error caught on purpose and not looked at is not an unused variable.
    '@typescript-eslint/no-unused-vars': ['error', { caughtErrors: 'none' }]
  }
};
