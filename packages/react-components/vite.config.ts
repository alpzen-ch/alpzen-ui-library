import { defineConfig } from 'vitest/config';

export default defineConfig({
  build: {
    target: 'es2022',
    minify: false,
    sourcemap: true,
    lib: { entry: 'src/index.ts', formats: ['es'] },
    rolldownOptions: {
      onwarn(warning, warn) {
        // The directives are preserved, which scripts/test-package.mjs verifies.
        if (warning.code !== 'MODULE_LEVEL_DIRECTIVE') warn(warning);
      },
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@griffel\//, /^@floating-ui\//],
      output: {
        // One output file per module keeps the package tree-shakeable
        // and preserves the "use client" directives.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
  },
});
