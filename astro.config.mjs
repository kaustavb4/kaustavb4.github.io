import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kaustavb4.github.io',
  outDir: './build',
  // GitHub Pages skips folders that start with an underscore.
  build: { assets: 'assets' },
  // Addresses from the previous version of the site.
  redirects: {
    '/experience': '/#experience',
    '/project': '/#work',
    '/resume': '/resume.pdf',
  },
});
