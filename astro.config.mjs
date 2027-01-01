import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  // Set `site` to the live URL once the domain is chosen.
  // Canonical URLs need it, and so will the sitemap.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Familjen Grotesk',
      cssVariable: '--font-familjen',
      weights: ['400 700'],
      styles: ['normal'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
