// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['@/screens/*', '@/app/*'], message: 'shared/ must not depend on screens/ or app/.' }] },
      ],
    },
  },
  {
    ignores: ['dist/*'],
  },
]);
