import type { APIRoute } from 'astro';
import profile from '../data/profile.json';
import projects from '../data/projects.json';

export const prerender = true;

export const GET: APIRoute = () => {
  const staticRoutes = ['/', '/viboo/', '/about/', '/resume/'];
  const workRoutes = projects
    .filter((p) => p.published)
    .map((p) => `/work/${p.slug}/`);

  const urls = [...staticRoutes, ...workRoutes];
  const lastmod = profile.lastUpdatedIso;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (route) => `  <url>
    <loc>${new URL(route, profile.siteUrl).toString()}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
