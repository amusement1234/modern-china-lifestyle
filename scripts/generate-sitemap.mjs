import { writeFileSync } from 'node:fs';
import { articles } from '../src/articles.js';

const siteUrl = (process.env.SITE_URL || 'https://example.com').replace(/\/$/, '');
const paths = ['/', '/articles', ...articles.map((article) => `/article/${article.slug}`)];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')}
</urlset>
`;

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`Generated sitemap with ${paths.length} URLs`);
