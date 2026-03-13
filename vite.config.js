import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const DEV_PORT = Number(process.env.VITE_DEV_PORT || 6010);

export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Allow access from all interfaces
    port: DEV_PORT,
    strictPort: false,
    open: true, // Open browser when dev server starts
    proxy: {
      // Same as RightMedia/client: proxy /api to hosted backend so dev works without CORS
      '/api': {
        target: 'https://rightmediaagent.com',
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
