import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  server: { host: true, port: 3000 },
  vite: { plugins: [tailwind()] },
});
