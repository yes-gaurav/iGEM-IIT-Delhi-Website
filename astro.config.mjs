// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://igem-iitd.vercel.app', // update this once you have your Vercel URL or custom domain
  vite: {
    plugins: [tailwindcss()]
  }
});