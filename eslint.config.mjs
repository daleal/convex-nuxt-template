// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt(
  { ignores: ['public/**', '!convex/public/**', '!domains/public/**'] },
  {
    files: ['convex/**/*.ts', 'convex/public/**/*.ts'],
    ignores: ['convex/_generated/**'],
  },
  {
    rules: {
      '@stylistic/arrow-parens': ['error', 'always'],
      '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
      '@stylistic/quote-props': ['error', 'as-needed', { numbers: true }],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/multiline-ternary': ['error', 'always-multiline'],

      '@typescript-eslint/unified-signatures': ['off'],

      'vue/multi-word-component-names': ['off'],

      'import/order': ['error', {
        groups: ['builtin', 'external', 'internal', 'index', 'parent', 'object', 'sibling'],
        pathGroups: [
          { pattern: '~/**', group: 'internal', position: 'before' },
          { pattern: '**/*.svg?component', group: 'internal', position: 'after' },
          { pattern: '~/**/components/**', group: 'internal', position: 'after' },
          { pattern: '**/*.vue', group: 'internal', position: 'after' },
          { pattern: '**/*.scss', group: 'internal', position: 'after' },
          { pattern: './**/*.vue', group: 'sibling', position: 'after' },
        ],
        alphabetize: { order: 'asc', orderImportKind: 'asc' },
        warnOnUnassignedImports: true,
      }],
    },
  },
);
