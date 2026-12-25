import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/storybook-static/**',
      '**/coverage/**',
      '**/test-results/**',
      '**/playwright-report/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    ...reactHooks.configs.flat.recommended,
  },
  {
    files: ['**/*.{ts,tsx}'],
    rules: { '@typescript-eslint/consistent-type-imports': 'error' },
  },
  {
    // Visual decisions belong in the theme.
    files: ['packages/react-components/src/components/**/*.{ts,tsx}'],
    ignores: ['**/*.test.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Literal[value=/^(#[0-9a-f]{3,8}$|(rgb|hsl)a?\\()/i]',
          message: 'Use a color token.',
        },
        {
          selector:
            'Property[key.name=/^(fontSize|fontWeight|lineHeight|letterSpacing|borderRadius|height|minHeight|boxShadow|transitionDuration)$/] > Literal[value=/\\d(px|ms|em)|^\\d{3}$/]:not([value=/^(1em$|calc\\(100%)/])',
          message: 'Use a token instead of a fixed value.',
        },
        {
          selector: 'MemberExpression[object.name="tokens"][property.name=/^shadow\\d/]',
          message: 'Use an elevation token, which says what the shadow means.',
        },
      ],
    },
  },
  {
    files: ['**/*.{js,mjs}'],
    languageOptions: { globals: globals.node },
  },
);
