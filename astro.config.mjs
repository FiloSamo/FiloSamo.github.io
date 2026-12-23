import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://filipposamori.me',
  vite: {
    plugins: [tailwindcss()],
  },
});
