import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import hooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig(
  globalIgnores(['dist/**', '.npm-cache/**', 'public/**']),
  { files: ['**/*.{js,mjs,ts,tsx}'], extends: [js.configs.recommended] },
  { files: ['**/*.{ts,tsx}'], extends: [tseslint.configs.recommended] },
  { files: ['src/**/*.tsx', 'src/**/use*.ts'], extends: [hooks.configs.flat.recommended] },
  {
    files: ['tests/**/*.test.mjs'],
    languageOptions: { globals: { expect: 'readonly', test: 'readonly' } },
  },
  prettier,
);
