import { f as createComponent, k as renderComponent, l as renderScript, r as renderTemplate, n as Fragment, u as unescapeHTML, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_FsE8SzUp.mjs';
import 'piccolore';
import { $ as $$Layout, a as $$Header, b as $$Footer } from '../chunks/Footer_C9q5WLFA.mjs';
import { $ as $$ProfileCard } from '../chunks/ProfileCard_Bt447iu7.mjs';
import { $ as $$JobPostCard } from '../chunks/JobPostCard_CIib3VSs.mjs';
import { d as fetchActiveJobs, j as jobPostSlug, a as jobType } from '../chunks/jobPost_wl7F7crh.mjs';
import { p as profileSlug } from '../chunks/slug_DwvIPRVr.mjs';
import { a as profileName, i as initials, p as profileHeadline } from '../chunks/profile_GS1jz8Pr.mjs';
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const prerender = false;
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const SUPABASE_URL = undefined                                   ;
  const SUPABASE_KEY = undefined                                        ;
  let ssrProfiles = [];
  let ssrTotal = 0;
  const schemaItemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AI developers & vibecoders — vibecoding.work",
    description: "AI developer and vibe coding jobs, plus a community of AI developers and vibecoders helping each other get hired.",
    url: "https://vibecoding.work/",
    numberOfItems: ssrTotal,
    itemListElement: ssrProfiles.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://vibecoding.work/profile/${profileSlug(p)}/`,
      name: profileName(p)
    }))
  };
  const latestJobs = await fetchActiveJobs(SUPABASE_URL, SUPABASE_KEY, { });
  const heroBuilders = ssrProfiles.slice(0, 4);
  const heroJobs = latestJobs.slice(0, 2);
  const now = /* @__PURE__ */ new Date();
  const todayIso = now.toISOString().slice(0, 10);
  const todayLabel = now.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const FAQ = [
    {
      q: "What is vibe coding?",
      a: "Vibe coding is building software by describing what you want to AI coding tools — like Cursor, Claude Code, Lovable, v0 or Replit — then steering, testing and shipping the result. vibecoding.work is where AI developers and vibecoders who build this way find jobs and each other."
    },
    {
      q: "How do I find an AI developer or vibe coding job?",
      a: "Create a free profile, add the projects you've shipped and apply to open jobs on the jobs board. Members upvote and endorse each other's work, so your profile shows real proof — not just a CV."
    },
    {
      q: "Do I need years of experience?",
      a: "No. Teams here hire based on what you've built. You'll find full-time AI developer jobs, freelance vibe coding work, short paid projects and internships."
    },
    {
      q: "Is vibecoding.work free?",
      a: "Yes. Creating a profile, applying to jobs and posting a job are all free."
    },
    {
      q: "How do companies hire AI developers here?",
      a: "Post a job, freelance project or internship for free. Every applicant comes with real projects, upvotes from other builders and endorsements from the community."
    }
  ];
  const schemaFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  };
  const MS_7D = 7 * 24 * 60 * 60 * 1e3;
  const newThisWeek = ssrProfiles.filter((p) => Date.now() - new Date(p.created_at).getTime() < MS_7D).length;
  const FILTERS = [
    // Filters describe what *members* are looking for — actual job posts live on /jobs
    { key: "all", label: "Everyone", query: "" },
    { key: "intern", label: "🎓 Internship", query: "employment_type=eq.INTERN" },
    { key: "freelance", label: "⚡ Freelance work", query: "employment_type=in.(CONTRACTOR,TEMPORARY)" },
    { key: "job", label: "🚀 A full-time or part-time job", query: "employment_type=in.(FULL_TIME,PART_TIME)" }
  ];
  const TOOLS = ["Cursor", "Claude Code", "Lovable", "v0", "Bolt", "Replit", "Windsurf", "Copilot", "Supabase", "Vercel", "Next.js", "Python"];
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "AI Developer & Vibe Coding Jobs + Community | vibecoding.work", "description": "Find AI developer and vibe coding jobs, freelance work and internships. Join a free community of AI developers and vibecoders who help each other get hired." }, { "default": async ($$result2) => renderTemplate`  ${renderComponent($$result2, "Header", $$Header, {})} ${maybeRenderHead()}<main class="w-full"> <!-- ═══════════ HERO ═══════════════════════════════════════ --> <section class="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20"> <p class="rule-label"> <span>AI developer &amp; vibe coding jobs</span> <time${addAttribute(todayIso, "datetime")} class="text-fog font-medium tracking-[0.06em]">${todayLabel}</time> </p> <div class="grid lg:grid-cols-[1fr_20rem] gap-10 lg:gap-14 pt-8 sm:pt-10"> <!-- Lead --> <div class="fade-in"> <h1 class="text-[clamp(2.6rem,6.6vw,4.6rem)] leading-[1.02] text-balance">
Where AI developers and vibecoders <span class="text-acid">get hired.</span> </h1> <p class="text-[1.1rem] sm:text-[1.2rem] text-fog leading-relaxed mt-6 max-w-[36rem]">
Show what you've shipped, connect with other builders and find
<strong class="text-snow font-semibold">AI developer and vibe coding jobs</strong>, freelance work and internships.
            Free for builders and for teams that hire.
</p> <div class="flex flex-wrap items-center gap-3 mt-8"> <a href="/submit" class="btn-primary">Create your free profile <span aria-hidden="true">→</span></a> <a href="/jobs/" class="btn-ghost">Browse jobs</a> <a href="/post-job" class="text-[0.92rem] font-semibold text-acid hover:underline underline-offset-4 px-2 py-2">Hiring? Post a job — free</a> </div> <!-- Featured on vibecoders.co --> <aside class="mt-10 bg-raised border-l-[3px] border-acid px-5 sm:px-6 py-5 max-w-[36rem]" aria-label="Featured on vibecoders.co"> <p class="text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-fog">Featured for free on</p> <a href="https://vibecoders.co" target="_blank" rel="noopener" class="inline-block font-display text-[1.75rem] leading-tight mt-1 hover:text-acid transition-colors">vibecoders.co</a> <p class="text-[0.95rem] text-fog leading-relaxed mt-1.5">
Every profile and job post here is also featured on <span class="text-snow font-medium">vibecoders.co</span> —
              the #1 resource for vibecoders, creators &amp; founders.
</p> </aside> </div> <!-- Rail: what's being featured right now --> ${(heroBuilders.length > 0 || heroJobs.length > 0) && renderTemplate`<aside class="fade-in lg:border-l lg:border-line lg:pl-10" style="animation-delay:100ms" aria-label="Latest builders and jobs"> ${heroBuilders.length > 0 && renderTemplate`<section aria-labelledby="hero-builders"> <h2 id="hero-builders" class="font-display text-[1.05rem] tracking-[0.1em] uppercase text-center pb-3 border-b border-snow">New builders</h2> <ul class="divide-y divide-line"> ${heroBuilders.map((p) => renderTemplate`<li> <a${addAttribute(`/profile/${profileSlug(p)}/`, "href")} class="group flex items-start gap-3 py-3.5"> <span class="w-10 h-10 shrink-0 rounded-full overflow-hidden bg-[#F2F2F2] grid place-items-center text-[0.75rem] font-semibold text-fog"> ${p.image_url ? renderTemplate`<img${addAttribute(p.image_url, "src")} alt="" width="40" height="40" loading="lazy" class="w-full h-full object-cover">` : initials(profileName(p))} </span> <span class="min-w-0"> <span class="block font-semibold text-[0.92rem] leading-snug group-hover:text-acid transition-colors">${profileName(p)}</span> ${profileHeadline(p) && renderTemplate`<span class="block text-[0.82rem] text-fog leading-snug line-clamp-2">${profileHeadline(p)}</span>`} </span> </a> </li>`)} </ul> <a href="#builders" class="block text-[0.8rem] font-semibold text-acid hover:underline underline-offset-4 mt-1">See all builders →</a> </section>`} ${heroJobs.length > 0 && renderTemplate`<section aria-labelledby="hero-jobs"${addAttribute([heroBuilders.length > 0 && "mt-8"], "class:list")}> <h2 id="hero-jobs" class="font-display text-[1.05rem] tracking-[0.1em] uppercase text-center pb-3 border-b border-snow">Job posts</h2> <ul class="divide-y divide-line"> ${heroJobs.map((j) => renderTemplate`<li> <a${addAttribute(`/jobs/${jobPostSlug(j)}/`, "href")} class="group block py-3.5"> <span class="block font-semibold text-[0.92rem] leading-snug group-hover:text-acid transition-colors">${j.title}</span> <span class="block text-[0.82rem] text-fog leading-snug">${j.name} · ${jobType(j.employment_type).label}</span> </a> </li>`)} </ul> <a href="/jobs/" class="block text-[0.8rem] font-semibold text-acid hover:underline underline-offset-4 mt-1">See all jobs →</a> </section>`} </aside>`} </div> </section> <!-- ═══════════ TOOL MARQUEE ═══════════════════════════════ --> <section data-nosnippet class="border-y border-line/70 bg-surface/40 overflow-hidden" aria-label="Tools our builders ship with"> <div class="marquee-track flex w-max gap-10 py-4" style="animation: marquee 40s linear infinite;"> ${[...TOOLS, ...TOOLS].map((t) => renderTemplate`<span class="font-mono text-[0.8rem] text-fog whitespace-nowrap flex items-center gap-10"> ${t}<span class="text-acid/60">✦</span> </span>`)} </div> </section> <!-- ═══════════ BUILDERS ═══════════════════════════════════ --> <section id="builders" class="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-20"> <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"> <div> <span class="eyebrow">the community</span> <h2 class="font-bold tracking-[-0.03em] text-[clamp(1.9rem,4vw,2.8rem)] leading-tight mt-2">
Talent that ships. <span class="text-fog">Ready for a first shot.</span> </h2> <p class="text-fog mt-2 flex items-center gap-3 flex-wrap"> <span id="profile-count">${"Builders"}</span> ${newThisWeek > 0 && renderTemplate`<span class="chip chip-new"> <span class="w-1.5 h-1.5 rounded-full bg-void/70 vc-pulse"></span> ${newThisWeek} new this week
</span>`} </p> </div> <!-- Filters: what members are looking for (job posts are on /jobs) --> <div class="md:max-w-[34rem] md:text-right"> <p class="field-label mb-2.5">Members looking for</p> <div id="filters" class="flex flex-wrap md:justify-end gap-2" role="radiogroup" aria-label="Filter members by what they're looking for"> ${FILTERS.map((f, i) => renderTemplate`<label class="pill-option"> <input type="radio" name="looking-for"${addAttribute(f.key, "value")}${addAttribute(f.query, "data-query")}${addAttribute(i === 0, "checked")} autocomplete="off"> <span>${f.label}</span> </label>`)} </div> <a href="/jobs/" class="inline-flex items-center gap-1.5 mt-3 text-[0.88rem] text-acid hover:underline underline-offset-4">💼 Looking for job posts? See open jobs →</a> </div> </div> <!-- "New since last visit" banner (shown by JS) --> <div id="new-visit-banner" class="hidden items-center justify-between gap-4 mb-6 px-4 py-3 rounded border border-acid/30 bg-acid/5"> <span class="flex items-center gap-2 text-[0.9rem] text-acid"> <span class="w-1.5 h-1.5 rounded-full bg-acid shrink-0 vc-pulse"></span> <span id="new-visit-text"></span> </span> <button id="dismiss-visit-banner" class="text-fog hover:text-snow transition-colors" aria-label="Dismiss">✕</button> </div> <!-- Loading skeleton (hidden when SSR succeeds) --> <div id="loading-state"${addAttribute(ssrProfiles.length > 0 ? "hidden" : "", "class")}> <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"> ${[...Array(6)].map(() => renderTemplate`<div class="card p-6 animate-pulse"> <div class="flex gap-4"> <div class="w-14 h-14 rounded bg-raised"></div> <div class="flex-1 space-y-2 pt-1"> <div class="h-3.5 bg-raised rounded w-3/4"></div> <div class="h-5 bg-raised rounded-full w-28"></div> </div> </div> <div class="space-y-2 mt-5"> <div class="h-2.5 bg-raised rounded"></div> <div class="h-2.5 bg-raised rounded w-5/6"></div> <div class="h-2.5 bg-raised rounded w-2/3"></div> </div> </div>`)} </div> </div> <!-- Empty state --> <div id="empty-state" class="hidden card text-center px-6 py-16"> <p class="text-[2.5rem] mb-3">🌱</p> <p class="font-semibold text-[1.4rem] mb-2">Nobody here yet.</p> <p class="text-fog mb-6">Be the first builder in this lane — it takes two minutes.</p> <a href="/submit" class="btn-primary">Drop your profile →</a> </div> <!-- Error state --> <div id="error-state" class="hidden banner-error text-center">
Couldn't load builders. Refresh to try again.
</div> <!-- Profile grid — SSR-populated for page 0 --> <div id="profile-list"${addAttribute(ssrTotal, "data-ssr-total")}${addAttribute(`${ssrProfiles.length === 0 ? "hidden " : ""}grid-cards`, "class")}> ${ssrProfiles.map((profile, i) => renderTemplate`${renderComponent($$result2, "ProfileCard", $$ProfileCard, { "profile": profile, "index": i })}`)} </div> <!-- Pagination --> <div id="pagination" class="hidden mt-10 items-center justify-center gap-3"> <button id="page-prev" class="btn-ghost !py-2 !px-4 !text-[0.85rem] disabled:opacity-30 disabled:cursor-not-allowed">← Prev</button> <span id="page-indicator" class="font-mono text-[0.75rem] text-fog px-2"></span> <button id="page-next" class="btn-ghost !py-2 !px-4 !text-[0.85rem] disabled:opacity-30 disabled:cursor-not-allowed">Next →</button> </div> </section> <!-- ═══════════ LATEST JOBS ════════════════════════════════ --> <section id="jobs" class="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-28"> <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"> <div> <span class="eyebrow">paid work</span> <h2 class="font-bold tracking-[-0.03em] text-[clamp(1.9rem,4vw,2.8rem)] leading-tight mt-2">
AI developer &amp; <span class="gradient-text">vibe coding jobs.</span> </h2> <p class="text-fog mt-2">Real, paid opportunities from teams that value what you've built.</p> </div> <div class="flex flex-wrap gap-3"> <a href="/jobs/" class="btn-ghost">See all jobs</a> <a href="/post-job" class="btn-primary">Post a job — free →</a> </div> </div> ${latestJobs.length > 0 ? renderTemplate`<div class="grid md:grid-cols-2 gap-4"> ${latestJobs.map((job, i) => renderTemplate`${renderComponent($$result2, "JobPostCard", $$JobPostCard, { "job": job, "index": i })}`)} </div>` : renderTemplate`<div class="card p-8 sm:p-10 text-center"> <p class="text-[2.2rem]">💼</p> <p class="font-semibold text-[1.3rem] mt-2">Hiring an AI developer or need a small project built?</p> <p class="text-fog mt-2 mb-6 max-w-md mx-auto">Post a job or a paid assignment for free and give someone their first real job.</p> <a href="/post-job" class="btn-primary">Post the first job →</a> </div>`} </section> <!-- ═══════════ HOW IT WORKS ═══════════════════════════════ --> <section id="how" class="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-28"> <span class="eyebrow">how it works</span> <h2 class="font-bold tracking-[-0.03em] text-[clamp(1.9rem,4vw,2.8rem)] leading-tight mt-2 max-w-2xl">
No 5-years-of-experience gatekeeping. <span class="gradient-text">Just show your work.</span> </h2> <div class="grid md:grid-cols-3 gap-4 mt-10"> ${[
    { n: "01", icon: "📦", title: "Join & show your work", body: "Create your profile, add the projects you've shipped and link your LinkedIn or GitHub. No CV, no cover letter." },
    { n: "02", icon: "🤝", title: "Connect & lift each other", body: "Upvote projects you love, connect on LinkedIn or GitHub and endorse the people you have built with. Your network grows with every project." },
    { n: "03", icon: "💼", title: "Get hired together", body: "Members share job leads and referrals, and teams post AI developer jobs and paid assignments here. Apply with a profile that has real projects and real people vouching for you." }
  ].map((s, i) => renderTemplate`<div class="card card-hover p-6 sm:p-7 fade-in"${addAttribute(`animation-delay:${i * 80}ms`, "style")}> <div class="flex items-center justify-between"> <span class="text-[1.8rem]">${s.icon}</span> <span class="font-mono text-[0.75rem] text-fog">${s.n}</span> </div> <h3 class="font-semibold text-[1.25rem] mt-6">${s.title}</h3> <p class="text-fog text-[0.93rem] leading-relaxed mt-2">${s.body}</p> </div>`)} </div> </section> <!-- ═══════════ COMMUNITY ══════════════════════════════════ --> <section id="community" class="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-28"> <div class="relative card !rounded overflow-hidden p-7 sm:p-12"> <div class="orb w-[380px] h-[380px] bg-violet -top-40 -right-20 !opacity-35"></div> <div class="orb w-[260px] h-[260px] bg-acid -bottom-32 left-10 !opacity-15"></div> <div class="relative grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center"> <div> <span class="eyebrow">be part of something</span> <h2 class="font-bold tracking-[-0.03em] text-[clamp(1.9rem,4vw,2.6rem)] leading-tight mt-2">
Nobody gets their first job alone.
</h2> <p class="text-fog text-[1.02rem] leading-relaxed mt-4 max-w-lg">
vibecoding.work is a community built on generosity. Help someone today, and someone will help you tomorrow —
<em class="text-snow not-italic font-medium">that's how first jobs actually happen.</em>
No recruiters, no fees, just people looking out for each other.
</p> <div class="flex flex-wrap gap-3 mt-8"> <a href="/submit" class="btn-primary">Join the community →</a> <a href="/post-job" class="btn-ghost">Hiring? Post a job</a> </div> </div> <ul class="grid grid-cols-2 gap-3"> ${[
    { icon: "🤝", t: "Connect on LinkedIn or GitHub" },
    { icon: "🔥", t: "Upvote the projects you love" },
    { icon: "⭐", t: "Endorse people you have built with" },
    { icon: "📣", t: "Share job leads & referrals" }
  ].map((x) => renderTemplate`<li class="rounded border border-line bg-raised/70 p-4 sm:p-5"> <span class="text-[1.4rem]">${x.icon}</span> <p class="font-medium text-[0.95rem] mt-3 leading-snug">${x.t}</p> </li>`)} </ul> </div> </div> </section> <!-- ═══════════ FAQ ════════════════════════════════════════ --> <section id="faq" class="scroll-mt-20 max-w-3xl mx-auto px-4 sm:px-6 md:px-8 pt-28"> <span class="eyebrow">questions</span> <h2 class="font-bold tracking-[-0.03em] text-[clamp(1.9rem,4vw,2.6rem)] leading-tight mt-2">
AI developer &amp; vibe coding jobs, <span class="gradient-text">explained.</span> </h2> <div class="mt-8 space-y-3"> ${FAQ.map((f, i) => renderTemplate`<details class="faq card group p-5 sm:p-6"${addAttribute(i === 0, "open")}> <summary class="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-[1.05rem]"> ${f.q} <span class="faq-icon shrink-0 w-7 h-7 rounded-full border border-line flex items-center justify-center text-acid transition-transform" aria-hidden="true">+</span> </summary> <p class="text-fog leading-relaxed mt-3">${f.a}</p> </details>`)} </div> </section> <!-- ═══════════ FINAL CTA ══════════════════════════════════ --> <section class="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-28 text-center"> <h2 class="font-bold tracking-[-0.035em] text-[clamp(2.2rem,6vw,4rem)] leading-[1.02]">
Stop lurking.<br><span class="gradient-text">Start getting noticed.</span> </h2> <p class="text-fog text-[1.05rem] mt-5 max-w-md mx-auto">Your next job might come from someone in this community.</p> <a href="/submit" class="btn-primary mt-8 !text-[1.05rem] !px-7 !py-4">Join the community — it's free →</a> </section> </main> ${renderComponent($$result2, "Footer", $$Footer, {})} `, "head": async ($$result2) => renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "slot": "head" }, { "default": async ($$result3) => renderTemplate(_a || (_a = __template([' <script type="application/ld+json">', '</script> <script type="application/ld+json">', "</script> "])), unescapeHTML(JSON.stringify(schemaItemList)), unescapeHTML(JSON.stringify(schemaFaq))) })}` })} <!-- ═══════ CARD TEMPLATE — cloned by JS for filters / pages 1+ ═══════ --> <template id="tpl-card">${renderComponent($$result, "ProfileCard", $$ProfileCard, {})}</template> ${renderScript($$result, "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/index.astro", void 0);
const $$file = "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
