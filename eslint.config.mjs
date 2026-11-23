// eslint.config.mjs
import eslintConfig from '@bob-park/eslint-config-bobpark';

import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    extends: [eslintConfig],
  },
  ...nextVitals,
  ...nextTs,
]);
