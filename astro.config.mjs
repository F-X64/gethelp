import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  // Set your domain here when you have one, e.g. 'https://gethelp.de'
  site: 'https://emergencybutton.neocities.org',
});

