import sharedConfig from '@stack/eslint-config';

import ignores from './eslint.ignore.mjs';

const extensionRule = sharedConfig.find(
  (config) => config.files?.includes('**/*.{ts,tsx}') && config.rules?.['import-x/extensions'],
)?.rules['import-x/extensions'];

if (!Array.isArray(extensionRule)) {
  throw new Error('The shared TypeScript import extension rule is required.');
}

export default [
  ...sharedConfig,
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['**/*.mdx/**', '**/*.md/**'],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['src/**/*.{ts,tsx}', 'stories/**/*.{ts,tsx}', 'tests/catalogue/**/*.{ts,tsx}'],
    ignores: ['**/*.mdx/**', '**/*.md/**', '**/*.config.ts', '**/vitest.*.config.ts'],
    rules: {
      'import-x/extensions': [
        extensionRule[0],
        extensionRule[1],
        { pattern: extensionRule[2], checkSelfReference: true },
      ],
    },
  },
  ignores,
];
