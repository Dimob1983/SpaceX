import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react(), svgr()],
  server: {
    port: 5173,       // можно изменить, если порт занят
    open: true,       // откроет браузер автоматически
    strictPort: true, // выдаст ошибку, если порт занят
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    css: true,
  },
});