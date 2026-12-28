import { mergeConfig } from '@stack/vitest-config/vitest/config';
import vitestConfig from '@stack/vitest-config';

export default mergeConfig(vitestConfig, {
  test: {
    setupFiles: ['./vitest.setup.ts'],
  },
});
