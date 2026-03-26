import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';
import devtools from 'solid-devtools/vite';

export default defineConfig({
  plugins: [devtools(), solidPlugin()],
  optimizeDeps: {
    exclude: ['solid-bootstrap']
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['import'],  // Silences only the @import warnings
        // You can add others if needed: ['global-builtin', 'mixed-decls', 'color-functions']
      },
    },
  },
  server: {
    port: 3000,
  },
  build: {
    target: 'esnext',
  },
});
