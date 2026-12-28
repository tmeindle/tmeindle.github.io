import browserConfig from '@stack/vitest-config/browser';
import { mergeConfig } from '@stack/vitest-config/vitest/config';

export default mergeConfig(browserConfig, {
  optimizeDeps: {
    include: ['@stack/vitest-config > @testing-library/react'],
  },
  test: {
    name: 'theme',
    include: ['./tests/catalogue/**/*.browser.test.{ts,tsx}'],
    fileParallelism: false,
  },
});
