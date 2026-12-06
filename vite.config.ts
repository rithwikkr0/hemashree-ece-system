import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.glb', '**/*.gltf', '**/*.hdr', '**/*.mp4', '**/*.webm'],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    // The opt-in WebGL workbench is kept in its own lazy bundle.
    chunkSizeWarningLimit: 1600,
  },
});
