// prettier.config.ts, .prettierrc.ts, prettier.config.mts, or .prettierrc.mts

import { type Config } from 'prettier';

const config: Config = {
  arrowParens: 'avoid',
  useTabs: false,
  singleQuote: true,
  semi: true,
  bracketSpacing: true,
  printWidth: 100,
  bracketSameLine: true,
  tabWidth: 2,
  endOfLine: 'lf',
};

export default config;
