import { defineConfig, loadEnv } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function publicSiteUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('Set SITE_URL to your public HTTPS domain before building.');
  }
  if (url.protocol !== 'https:' || url.username || url.password ||
      url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be an HTTPS origin without credentials, path, query or fragment.');
  }
  return url;
}

const pages = [
  { path: '/', title: 'Flex Printing & Signage in Sehore | Inkfolk Print Studio', description: 'Discover flex banners, shop signage, wedding invitations and visiting cards at Inkfolk Print Studio in Sehore. Explore print samples or request a quote.' },
  { path: '/work/', title: 'Print Portfolio | Inkfolk Print Studio, Sehore', description: 'Browse 18 print services in Sehore, including wedding cards, ID cards, vinyl graphics and event backdrops. Open a sample for materials and pricing details.' },
  { path: '/contact/', title: 'Contact & Print Quotes | Inkfolk Print Studio, Sehore', description: 'Contact Inkfolk Print Studio in Sehore for a printing quote. Send your size, quantity and deadline on WhatsApp or find the studio contact details.' }
];
const headerFile = readFileSync('public/_headers', 'utf8');
const policy = headerFile.match(/^\s*Content-Security-Policy:\s*(.+)$/m)[1];
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function pageHead(page, siteUrl) {
  const url = new URL(page.path, siteUrl).href;
  const image = new URL('/images/inkfolk-print-preview.jpg', siteUrl).href;
  const title = escape(page.title);
  const description = escape(page.description);
  const alt = 'Inkfolk Print Studio in Sehore, featuring a coral outdoor campaign poster';
  return `<title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Inkfolk Print Studio">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${alt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${alt}">`;
}

export default defineConfig(({command, mode}) => {
  if (command !== 'build') return {};
const env = loadEnv(mode, process.cwd(), 'SITE_URL');
const siteUrl = publicSiteUrl(
 env.SITE_URL?.trim() || 'https://inkfolk-print-studio.sumitlodhi0101.workers.dev'
);
  return {
    plugins: [{
      name: 'static-page-entries',
      closeBundle() {
        const template = readFileSync('dist/index.html', 'utf8');
        // frame-ancestors is enforced only in an HTTP header.
        const metaPolicy = policy.replace(/; frame-ancestors [^;]+/, '');
        for (const page of pages) {
          const dir = join('dist', page.path);
          mkdirSync(dir, { recursive: true });
          const html = template.replace('<!-- page-meta -->', pageHead(page, siteUrl))
            .replace('<head>', '<head>\n  <meta http-equiv="Content-Security-Policy" content="' + metaPolicy + '">');
          writeFileSync(join(dir, 'index.html'), html);
        }
        const notFound = template.replace('<!-- page-meta -->',
          '<title>Page not found | Inkfolk Print Studio</title><meta name="robots" content="noindex">')
          .replace('<head>', '<head>\n  <meta http-equiv="Content-Security-Policy" content="' + metaPolicy + '">')
          .replace('<div id="root"></div>', '<div id="root"><main><h1>Page not found</h1><a href="/">Go to Home</a></main></div>');
        writeFileSync('dist/404.html', notFound);
        const sitemap = pages.map(page => '<url><loc>' + new URL(page.path, siteUrl).href + '</loc></url>').join('\n');
        writeFileSync('dist/sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + sitemap + '\n</urlset>');
        writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + new URL('/sitemap.xml', siteUrl).href + '\n');
      }
    }]
  };
});
