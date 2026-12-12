import { getCollection } from 'astro:content';

import { site } from '../config/site';
export async function GET() {
  const routes = [
    '/',
    '/publications/',
    '/projects/',
    ...(site.blogEnabled ? ['/blog/'] : []),
    ...(await getCollection('projects', (p) => p.data.public)).map((p) => `/projects/${p.id}/`),
    ...(site.blogEnabled
      ? (await getCollection('posts', (p) => !p.data.draft)).map((p) => `/blog/${p.id}/`)
      : []),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((r) => `<url><loc>${site.url}${r}</loc></url>`).join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
