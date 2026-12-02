import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Repassa as chamadas /api para o backend, assim não precisamos de CORS
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
