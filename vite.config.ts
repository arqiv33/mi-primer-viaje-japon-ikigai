import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' hace que la app funcione en GitHub Pages (subruta) y dentro de Capacitor.
export default defineConfig({
  plugins: [react()],
  base: './',
});
