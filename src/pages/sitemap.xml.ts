import type { APIRoute } from 'astro';

// Rendered on request (cached at the edge) so new builders and jobs are discoverable without a redeploy
export const prerender = false;
import { profileSlug } from '../lib/slug';
import { JOB_TYPES, fetchActiveJobs, jobPostUrl } from '../lib/jobPost';

export const GET: APIRoute = async () => {
  const url = import.meta.env.PUBLIC_SUPABASE_URL;
  const key = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

  let profiles: { id: string; name: string | null; title: string; created_at: string }[] = [];

  if (url && key) {
    try {
      const res = await fetch(
        `${url}/rest/v1/jobs?select=id,name,title,created_at&order=created_at.desc`,
        { headers: { apikey: key, Authorization: `Bearer ${key}` } }
      );
      if (res.ok) profiles = await res.json();
    } catch { /* fallthrough */ }
  }

  const today = new Date().toISOString().split('T')[0];
  const jobs = await fetchActiveJobs(url, key, { limit: 1000 });
  const jobsLastmod = jobs[0]?.created_at.split('T')[0] ?? today;

  const entry = (loc: string, lastmod: string, changefreq: string, priority: string) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

  const jobUrls = [
    entry('https://vibecoding.work/jobs/', jobsLastmod, 'daily', '0.9'),
    // Only categories that have open posts (empty ones are noindex)
    ...Object.keys(JOB_TYPES).filter(t => jobs.some(j => (j.employment_type ?? 'FULL_TIME') === t))
      .map(t => entry(`https://vibecoding.work/jobs/?type=${t}`, jobs.find(j => (j.employment_type ?? 'FULL_TIME') === t)!.created_at.split('T')[0], 'daily', '0.7')),
    entry('https://vibecoding.work/post-job', today, 'monthly', '0.6'),
    entry('https://vibecoding.work/submit', today, 'monthly', '0.6'),
    ...jobs.map(j => entry(jobPostUrl(j), j.created_at.split('T')[0], 'weekly', '0.9')),
  ].join('\n');

  const profileUrls = profiles.map(p => {
    const slug = profileSlug(p);
    const date = p.created_at.split('T')[0];
    return `  <url>
    <loc>https://vibecoding.work/profile/${slug}/</loc>
    <lastmod>${date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://vibecoding.work/</loc>
    <lastmod>${profiles[0]?.created_at.split('T')[0] ?? today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
${jobUrls}
${profileUrls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
};
