import { mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

// Runs the checks on YOUR practice code: npm run check P02
// They're separate from `npm test` because they fail until you fix the bugs.
export default mergeConfig(viteConfig, {
  test: { include: ['src/practice/practice.check.tsx'] },
});
