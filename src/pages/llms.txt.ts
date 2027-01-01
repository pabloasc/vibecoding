import type { APIRoute } from 'astro';

// Rendered on request (cached at the edge) so new builders and jobs show up without a redeploy
export const prerender = false;
import { profileSlug } from '../lib/slug';
import { fetchActiveJobs, jobPostUrl, jobType, formatSalary } from '../lib/jobPost';
import { type Profile, lookingForText, profileName, profileHeadline } from '../lib/profile';

export const GET: APIRoute = async () => {
  const url = import.meta.env.PUBLIC_SUPABASE_URL;
  const key = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

  let profiles: Profile[] = [];

  if (url && key) {
    try {
      const res = await fetch(
        `${url}/rest/v1/jobs?select=*&order=created_at.desc`,
        { headers: { apikey: key, Authorization: `Bearer ${key}` } }
      );
      if (res.ok) profiles = await res.json();
    } catch { /* fallthrough */ }
  }

  const lines: string[] = [
    '# vibecoding.work',
    '',
    '> AI developer and vibe coding jobs, plus a community of AI developers and vibecoders helping each other get hired.',
    '> Members share their projects, connect, endorse each other and find developer jobs and freelance work.',
    '',
    `URL: https://vibecoding.work/`,
    `Builders: ${profiles.length}`,
    '',
    '---',
    '',
  ];

  const jobs = await fetchActiveJobs(url, key);
  lines.push('## Open jobs & paid assignments', '', `Post a job (free): https://vibecoding.work/post-job`, '');
  for (const j of jobs) {
    const salary = formatSalary(j);
    lines.push(`### ${j.title} — ${j.name}`);
    lines.push(`Type: ${jobType(j.employment_type).label}${j.is_remote ? ' · Remote' : ''}${(j.locations ?? []).length ? ` · ${(j.locations ?? []).join(', ')}` : ''}`);
    if (salary) lines.push(`Pay: ${salary}`);
    if (j.valid_through) lines.push(`Apply by: ${j.valid_through}`);
    lines.push(`Details: ${jobPostUrl(j)}`, `Apply: ${j.link}`, '', j.description, '', '---', '');
  }

  lines.push('## Builders', '');

  for (const p of profiles) {
    const date = new Date(p.created_at).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
    const remote = p.is_remote === true ? 'Open to remote' : p.is_remote === false ? 'Not open to remote' : null;
    const locationParts = [remote, ...(p.locations ?? [])].filter(Boolean);
    const location = locationParts.join(', ') || 'Location not specified';

    const headline = profileHeadline(p);
    lines.push(`### ${profileName(p)}${headline ? ` — ${headline}` : ''}`);
    lines.push(`Joined: ${date}`);
    lines.push(lookingForText(p.employment_type));
    lines.push(`Location: ${location}`);
    lines.push(`Profile: ${p.link}`);
    lines.push(`Page: https://vibecoding.work/profile/${profileSlug(p)}/`);
    lines.push('');
    lines.push(p.description);
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
};
