import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// Static output: the build is plain HTML, CSS and a few tiny scripts.
// Set `site` to your real domain before you deploy (used for the sitemap and meta tags).
export default defineConfig({
  output: 'static',
  site: 'https://example.com',
  vite: { plugins: [tailwindcss()] },
})
