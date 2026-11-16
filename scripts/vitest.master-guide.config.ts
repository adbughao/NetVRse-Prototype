import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['scripts/generate-master-guide.test.ts'],
    environment: 'node',
  },
});
