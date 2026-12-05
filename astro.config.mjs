import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  site: process.env.MCU_ATLAS_SITE,
  base: process.env.MCU_ATLAS_BASE_PATH ?? '/',
  server: { host: true, port: 3000 },
  vite: { plugins: [tailwind()] },
});
