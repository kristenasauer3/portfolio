import eslintPluginAstro from 'eslint-plugin-astro';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default [
  ...eslintPluginAstro.configs.recommended,
  {
    plugins: { 'jsx-a11y': jsxA11y },
    rules: {
      ...jsxA11y.configs.recommended.rules,
      'astro/jsx-a11y/alt-text': 'error',
      'astro/jsx-a11y/anchor-is-valid': 'warn',
    },
  },
];
