import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
  {
    ignores: [
      'dist/**',
      'build/**',
      'node_modules/**',
      '.eslintcache',
      'public/**',
      '*.config.js',
      '*.config.ts'
    ]
  },
  {
    files: ['src/**/*.{js,jsx}', 'api/*.js', 'tests/*.js'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      // Components used only in JSX start with a capital and look unused to ESLint.
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]' }],
      'no-console': 'off',
    },
  },
]
