import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { enquiryViteHandler } from './server/enquiryViteHandler.js';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'enquiry-api-dev-middleware',
        configureServer(server) {
          server.middlewares.use(enquiryViteHandler);
        },
        configurePreviewServer(server) {
          server.middlewares.use(enquiryViteHandler);
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
