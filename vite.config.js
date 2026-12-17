import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

// Rewrites clean URLs (/thank-you, /price-guide, /guide-price) to their .html files so they work in
// `npm run dev`, `npm run preview` and Bolt's preview window.
// (On Cloudflare, wrangler's html_handling does the same job.)
function cleanUrls() {
  const rewrite = (req, _res, next) => {
    const path = (req.url || '').split('?')[0].split('#')[0];
    const query = (req.url || '').slice(path.length);
    const m = path.match(/^\/(thank-you|price-guide|guide-price)\/?$/);
    if (m) {
      req.url = '/' + m[1] + '.html' + query;
    }
    next();
  };
  return {
    name: 'clean-urls',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  base: '/', // built asset URLs are root-absolute so 404.html works at any depth
  plugins: [cleanUrls()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        priceGuide: resolve(root, 'price-guide.html'),
        guidePrice: resolve(root, 'guide-price.html'),
        thankYou: resolve(root, 'thank-you.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});
