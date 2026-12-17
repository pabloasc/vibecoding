import { e as createAstro, f as createComponent, k as renderComponent, r as renderTemplate, n as Fragment, u as unescapeHTML, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_FsE8SzUp.mjs';
import 'piccolore';
import { $ as $$Layout, a as $$Header, b as $$Footer } from '../chunks/Footer_C9q5WLFA.mjs';
import { $ as $$JobPostCard } from '../chunks/JobPostCard_CIib3VSs.mjs';
import { d as fetchActiveJobs, b as jobPostUrl, J as JOB_TYPES } from '../chunks/jobPost_wl7F7crh.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://vibecoding.work");
const prerender = false;
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const SUPABASE_URL = undefined                                   ;
  const SUPABASE_KEY = undefined                                        ;
  const typeParam = Astro2.url.searchParams.get("type") ?? "";
  const activeType = JOB_TYPES[typeParam] ? typeParam : "";
  const jobs = await fetchActiveJobs(SUPABASE_URL, SUPABASE_KEY, { });
  const typeHeadlines = {
    "": "AI developer & vibe coding jobs",
    FULL_TIME: "Full-time AI developer jobs",
    PART_TIME: "Part-time AI developer jobs",
    CONTRACTOR: "Freelance AI developer & vibe coding work",
    TEMPORARY: "Short paid AI & vibe coding projects",
    INTERN: "AI developer internships"
  };
  const h1 = typeHeadlines[activeType];
  const titleCase = (t) => t.replace(/\b(\w)(\w*)/g, (_, f, r) => f + r === "and" ? f + r : f.toUpperCase() + r);
  const pageTitle = activeType ? `${titleCase(h1)} | vibecoding.work` : "Open AI Developer & Vibe Coding Jobs | vibecoding.work";
  const pageDescription = activeType ? `Browse ${h1.startsWith("AI") ? h1 : h1[0].toLowerCase() + h1.slice(1)} — real opportunities for AI developers and vibecoders. Apply with your projects, no years of experience required.` : "Open AI developer and vibe coding jobs: remote roles, freelance work and internships for AI developers and vibecoders. Apply with your projects.";
  const schemaItemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: h1,
    url: `https://vibecoding.work/jobs/${activeType ? `?type=${activeType}` : ""}`,
    numberOfItems: jobs.length,
    itemListElement: jobs.map((j, i) => ({ "@type": "ListItem", position: i + 1, url: jobPostUrl(j) }))
  };
  const schemaBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://vibecoding.work/" },
      { "@type": "ListItem", position: 2, name: "Jobs", item: "https://vibecoding.work/jobs/" }
    ]
  };
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": pageTitle, "description": pageDescription, "canonical": activeType ? `/jobs/?type=${activeType}` : "/jobs/", "data-astro-cid-yu7srdu6": true }, { "default": async ($$result2) => renderTemplate`  ${renderComponent($$result2, "Header", $$Header, { "data-astro-cid-yu7srdu6": true })} ${maybeRenderHead()}<main class="relative" data-astro-cid-yu7srdu6> <div class="absolute inset-x-0 top-0 h-[380px] grid-bg pointer-events-none" data-astro-cid-yu7srdu6></div> <div class="orb w-[420px] h-[420px] bg-acid -top-56 right-0 !opacity-15" data-astro-cid-yu7srdu6></div> <div class="orb w-[380px] h-[380px] bg-violet -top-48 -left-40 !opacity-30" data-astro-cid-yu7srdu6></div> <div class="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-14 sm:pt-20" data-astro-cid-yu7srdu6> <div class="flex flex-col md:flex-row md:items-end justify-between gap-6" data-astro-cid-yu7srdu6> <div class="max-w-2xl fade-in" data-astro-cid-yu7srdu6> <span class="eyebrow" data-astro-cid-yu7srdu6>paid work for developers</span> <h1 class="font-bold tracking-[-0.035em] leading-[1.02] text-[clamp(2.2rem,5.5vw,3.6rem)] mt-3" data-astro-cid-yu7srdu6>${h1}</h1> <p class="text-fog text-[1.05rem] leading-relaxed mt-4" data-astro-cid-yu7srdu6>
Real, paid opportunities for AI developers and vibecoders. Apply with your projects —
            no "5 years of experience" required.
</p> </div> <a href="/post-job" class="btn-primary shrink-0" data-astro-cid-yu7srdu6>Post a job — it's free →</a> </div> <!-- Type filters (plain links so each one is crawlable) --> <nav class="flex flex-wrap gap-2 mt-10" aria-label="Filter by job type" data-astro-cid-yu7srdu6> <a href="/jobs/"${addAttribute(["pill-link", !activeType && "is-active"], "class:list")} data-astro-cid-yu7srdu6>All</a> ${Object.entries(JOB_TYPES).map(([value, t]) => renderTemplate`<a${addAttribute(`/jobs/?type=${value}`, "href")}${addAttribute(["pill-link", activeType === value && "is-active"], "class:list")} data-astro-cid-yu7srdu6>${t.emoji} ${t.label}</a>`)} </nav> <p class="font-mono text-[0.75rem] text-fog mt-6" data-astro-cid-yu7srdu6> ${jobs.length} open ${jobs.length === 1 ? "opportunity" : "opportunities"} </p> ${jobs.length > 0 ? renderTemplate`<div class="grid md:grid-cols-2 gap-4 mt-4" data-astro-cid-yu7srdu6> ${jobs.map((job, i) => renderTemplate`${renderComponent($$result2, "JobPostCard", $$JobPostCard, { "job": job, "index": i, "data-astro-cid-yu7srdu6": true })}`)} </div>` : renderTemplate`<div class="card text-center px-6 py-16 mt-4" data-astro-cid-yu7srdu6> <p class="text-[2.5rem] mb-3" data-astro-cid-yu7srdu6>🌱</p> <p class="font-semibold text-[1.4rem] mb-2" data-astro-cid-yu7srdu6>No open ${activeType ? JOB_TYPES[activeType].label.toLowerCase() : "jobs"} right now.</p> <p class="text-fog mb-6 max-w-md mx-auto" data-astro-cid-yu7srdu6>Hiring a developer or need a small project built? Post it here — it's free, and the right builder could reply today.</p> <a href="/post-job" class="btn-primary" data-astro-cid-yu7srdu6>Post a job →</a> </div>`} <!-- Employer pitch --> <section class="card relative overflow-hidden p-7 sm:p-10 mt-16" data-astro-cid-yu7srdu6> <div class="orb w-[300px] h-[300px] bg-violet -top-32 -right-16 !opacity-30" data-astro-cid-yu7srdu6></div> <div class="relative grid md:grid-cols-[1.3fr_1fr] gap-8 items-center" data-astro-cid-yu7srdu6> <div data-astro-cid-yu7srdu6> <span class="eyebrow" data-astro-cid-yu7srdu6>for companies, founders &amp; nonprofits</span> <h2 class="font-bold tracking-[-0.03em] text-[clamp(1.6rem,3.5vw,2.2rem)] leading-tight mt-2" data-astro-cid-yu7srdu6>Give someone their first break.</h2> <p class="text-fog leading-relaxed mt-3" data-astro-cid-yu7srdu6>
Post a job or a small paid assignment. Every applicant comes with real projects, upvotes from other AI developers
              and endorsements from the community — so you can hire with confidence.
</p> </div> <ul class="space-y-2.5 text-[0.95rem]" data-astro-cid-yu7srdu6> <li data-astro-cid-yu7srdu6>✅ Free to post</li> <li data-astro-cid-yu7srdu6>✅ Eligible for Google Jobs listings</li> <li data-astro-cid-yu7srdu6>✅ Applicants with real projects &amp; endorsements</li> </ul> </div> </section> </div> </main> ${renderComponent($$result2, "Footer", $$Footer, { "data-astro-cid-yu7srdu6": true })} `, "head": async ($$result2) => renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "slot": "head" }, { "default": async ($$result3) => renderTemplate(_a || (_a = __template([' <script type="application/ld+json">', '</script> <script type="application/ld+json">', "</script> "])), unescapeHTML(JSON.stringify(schemaItemList)), unescapeHTML(JSON.stringify(schemaBreadcrumb))) })}` })} `;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/jobs/index.astro", void 0);
const $$file = "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/jobs/index.astro";
const $$url = "/jobs";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
