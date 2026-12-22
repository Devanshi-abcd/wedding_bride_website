import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// WhatsApp only shows a link preview when og:image is an absolute URL.
// Vercel provides the production domain at build time; SITE_URL overrides it.
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || '';
const siteUrl = host ? (host.startsWith('http') ? host : `https://${host}`).replace(/\/$/, '') : '';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    { name: 'absolute-share-urls', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl) },
  ],
});
