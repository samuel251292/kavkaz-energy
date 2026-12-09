import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Production domain — set SITE_URL when building (e.g. SITE_URL=https://www.your-domain.com npm run build)
const SITE_URL = (process.env.SITE_URL ?? 'https://kavkaz-energy.example').replace(/\/$/, '');

const ROUTES = [
  '/', '/energy-collection', '/our-story', '/heritage', '/performance', '/partnerships', '/contact', '/shop', '/imprint', '/privacy',
  ...['original', 'zero-sugar', 'ice', 'pomegranate', 'wild-berry', 'lemon-mint', 'black-cherry', 'mango-passion-fruit', 'caucasus-herbs', 'peach', 'tarchun']
    .map((s) => `/energy-collection/${s}`),
];

function seoFiles(): Plugin {
  return {
    name: 'kavkaz-seo-files',
    generateBundle() {
      const urls = ROUTES.map((r) => `  <url><loc>${SITE_URL}${r}</loc></url>`).join('\n');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n` });
    },
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', SITE_URL);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles()],
  define: { __SITE_URL__: JSON.stringify(SITE_URL) },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) return 'motion';
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react';
          if (id.includes('i18next')) return 'i18n';
        },
      },
    },
  },
});
