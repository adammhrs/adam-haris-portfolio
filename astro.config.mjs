// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://adamharis.vercel.app', // change to your final domain
  build: { assets: 'assets' },
  vite: { plugins: [tailwindcss()] },
});
