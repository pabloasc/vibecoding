import { e as createAstro, f as createComponent, k as renderComponent, l as renderScript, r as renderTemplate, n as Fragment, u as unescapeHTML, m as maybeRenderHead, h as addAttribute } from '../../chunks/astro/server_FsE8SzUp.mjs';
import 'piccolore';
import { $ as $$Layout, a as $$Header, b as $$Footer } from '../../chunks/Footer_C9q5WLFA.mjs';
import { j as jobPostSlug, i as isExpired, a as jobType, f as formatSalary, b as jobPostUrl, c as jobPostingSchema } from '../../chunks/jobPost_wl7F7crh.mjs';
import { f as formatDate } from '../../chunks/profile_GS1jz8Pr.mjs';
export { renderers } from '../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a, _b;
const $$Astro = createAstro("https://vibecoding.work");
const prerender = false;
const $$slug = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { slug } = Astro2.params;
  const idMatch = slug?.match(/([0-9a-f]{8})$/i);
  if (!idMatch) return Astro2.redirect("/jobs/");
  const idPrefix = idMatch[1].toLowerCase();
  const SUPABASE_URL = undefined                                   ;
  const SUPABASE_KEY = undefined                                        ;
  let job = null;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/job_posts?select=*&id=gte.${idPrefix}-0000-0000-0000-000000000000&id=lte.${idPrefix}-ffff-ffff-ffff-ffffffffffff&limit=1`,
      { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }
    );
    if (res.ok) job = (await res.json())[0] ?? null;
  } catch {
  }
  if (!job) return Astro2.redirect("/jobs/");
  const canonicalSlug = jobPostSlug(job);
  if (slug !== canonicalSlug) return Astro2.redirect(`/jobs/${canonicalSlug}/`, 301);
  const expired = isExpired(job);
  const type = jobType(job.employment_type);
  const salary = formatSalary(job);
  const locations = (job.locations ?? []).filter(Boolean);
  const applyHref = job.link;
  const applyIsEmail = applyHref.startsWith("mailto:");
  const schemaBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://vibecoding.work/" },
      { "@type": "ListItem", position: 2, name: "Jobs", item: "https://vibecoding.work/jobs/" },
      { "@type": "ListItem", position: 3, name: job.title, item: jobPostUrl(job) }
    ]
  };
  const metaDescription = `${job.name} is hiring: ${job.title}${job.is_remote ? " (remote)" : locations.length ? ` in ${locations.join(", ")}` : ""}${salary ? ` · ${salary}` : ""}. ${job.description}`.slice(0, 158);
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `${job.title} at ${job.name}${job.is_remote ? " (Remote)" : ""} | vibecoding.work`, "description": metaDescription, "ogImage": job.image_url ?? "/og.png", "type": "article", "noindex": expired }, { "default": async ($$result2) => renderTemplate`  ${renderComponent($$result2, "Header", $$Header, {})} ${maybeRenderHead()}<main class="relative"> <div class="absolute inset-x-0 top-0 h-[360px] grid-bg pointer-events-none"></div> <div class="orb w-[420px] h-[420px] bg-acid -top-56 -left-32 !opacity-15"></div> <div class="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8"> <div class="flex items-center justify-between gap-4 mb-10"> <a href="/jobs/" class="text-fog hover:text-snow transition-colors text-[0.9rem]">← All jobs</a> <div id="owner-bar"${addAttribute(job.user_id ?? "", "data-owner-id")} class="hidden items-center gap-3 rounded-full border border-line bg-surface/80 pl-4 pr-1.5 py-1.5 font-mono text-[0.72rem]"> <span id="owner-label" class="text-fog">your post</span> <button id="delete-btn"${addAttribute(job.id, "data-job-id")} class="text-pink hover:underline px-1">Delete</button> <a${addAttribute(`/post-job?id=${job.id}`, "href")} class="btn-primary !py-1.5 !px-3.5 !text-[0.78rem]">Edit post</a> </div> </div> ${expired && renderTemplate`<div class="banner-error mb-8">This position closed on ${formatDate(job.valid_through)}. <a href="/jobs/" class="underline">See open jobs →</a></div>`} <!-- Header --> <section class="fade-in flex flex-col sm:flex-row gap-6 sm:items-center"> <div class="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded border border-line bg-raised overflow-hidden flex items-center justify-center font-mono font-bold text-[2rem]"> ${job.image_url ? renderTemplate`<img${addAttribute(job.image_url, "src")}${addAttribute(`${job.name} logo`, "alt")} class="w-full h-full object-contain p-2">` : job.name.trim()[0]?.toUpperCase()} </div> <div class="min-w-0"> <span class="eyebrow">${type.label.toLowerCase()}</span> <h1 class="font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2rem,5vw,3.2rem)] mt-2">${job.title}</h1> <p class="text-[1.15rem] text-fog mt-2">${job.name}</p> <div class="flex flex-wrap gap-2 mt-4"> <span class="chip !text-[0.75rem] !py-1.5 !px-3">${type.emoji} ${type.label}</span> ${job.is_remote === true && renderTemplate`<span class="chip !text-[0.75rem] !py-1.5 !px-3">🌍 Remote</span>`} ${locations.map((loc) => renderTemplate`<span class="chip !text-[0.75rem] !py-1.5 !px-3">📍 ${loc}</span>`)} ${salary && renderTemplate`<span class="chip chip-acid !text-[0.75rem] !py-1.5 !px-3">💰 ${salary}</span>`} </div> </div> </section> <div class="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-6 mt-12 items-start"> <article class="card p-6 sm:p-9"> <p class="eyebrow mb-5">about the role</p> <div class="text-[1rem] sm:text-[1.05rem] leading-[1.8] text-snow/85 whitespace-pre-wrap break-words">${job.description}</div> ${!expired && renderTemplate`<div class="flex flex-wrap items-center gap-3 mt-10 pt-6 border-t border-line"> <a${addAttribute(applyHref, "href")}${addAttribute(applyIsEmail ? void 0 : "_blank", "target")} rel="noopener noreferrer nofollow" class="btn-primary">
Apply ${applyIsEmail ? "by email" : "now"} ↗
</a> <span class="text-fog text-[0.88rem]">Tip: link your vibecoding.work profile in your application.</span> </div>`} </article> <aside class="lg:sticky lg:top-24 space-y-4"> <dl class="card p-6 space-y-4 text-[0.9rem]"> <div class="flex justify-between gap-4"><dt class="text-fog">Company</dt><dd class="text-right">${job.name}</dd></div> <div class="flex justify-between gap-4"><dt class="text-fog">Type</dt><dd class="text-right">${type.label}</dd></div> ${salary && renderTemplate`<div class="flex justify-between gap-4"><dt class="text-fog">Pay</dt><dd class="font-mono text-[0.85rem]">${salary}</dd></div>`} <div class="flex justify-between gap-4"><dt class="text-fog">Posted</dt><dd class="font-mono text-[0.82rem]">${formatDate(job.created_at)}</dd></div> ${job.valid_through && renderTemplate`<div class="flex justify-between gap-4"><dt class="text-fog">Apply by</dt><dd class="font-mono text-[0.82rem]">${formatDate(job.valid_through)}</dd></div>`} </dl> <a href="/submit" class="block card card-hover p-5"> <p class="text-[1.4rem]">📦</p> <p class="font-semibold mt-2">Stand out when you apply</p> <p class="text-fog text-[0.88rem] mt-1">Join the community, add your projects and endorsements, then share your profile link in your application.</p> </a> <a href="/post-job" class="block rounded border border-dashed border-line hover:border-acid/50 p-5 text-center transition-colors"> <p class="text-[0.9rem] text-fog">Hiring developers too?</p> <p class="font-semibold mt-1">Post a job — it's free <span class="text-acid">→</span></p> </a> </aside> </div> </div> </main> ${renderComponent($$result2, "Footer", $$Footer, {})} `, "head": async ($$result2) => renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "slot": "head" }, { "default": async ($$result3) => renderTemplate(_b || (_b = __template(["", '<script type="application/ld+json">', "</script> "])), !expired && renderTemplate(_a || (_a = __template(['<script type="application/ld+json">', "</script>"])), unescapeHTML(JSON.stringify(jobPostingSchema(job)))), unescapeHTML(JSON.stringify(schemaBreadcrumb))) })}` })} ${renderScript($$result, "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/jobs/[slug].astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/jobs/[slug].astro", void 0);
const $$file = "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/jobs/[slug].astro";
const $$url = "/jobs/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
