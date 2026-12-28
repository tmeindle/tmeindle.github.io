export default {
  printWidth: 120,
  singleQuote: true,
  trailingComma: 'all',
  proseWrap: 'always',
  overrides: [
    {
      files: [
        '**/*.jsonc',
        '.vscode/**/*.json',
        '**/tsconfig.json',
        '**/tsconfg.*.json',
        '**/rush-project.json',
        '*.code-workspace',
      ],
      options: {
        parser: 'json5',
        quoteProps: 'preserve',
        singleQuote: false,
        trailingComma: 'none',
      },
    },
  ],
};
