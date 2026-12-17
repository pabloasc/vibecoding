import { e as createAstro, f as createComponent, m as maybeRenderHead, h as addAttribute, r as renderTemplate, l as renderScript, k as renderComponent, n as Fragment, u as unescapeHTML } from '../../chunks/astro/server_FsE8SzUp.mjs';
import 'piccolore';
import { $ as $$Layout, a as $$Header, b as $$Footer } from '../../chunks/Footer_C9q5WLFA.mjs';
import 'clsx';
import { p as profileSlug } from '../../chunks/slug_DwvIPRVr.mjs';
import { i as initials, a as profileName, p as profileHeadline, s as strengthEmoji, S as STRENGTHS, P as PROJECTS_SELECT, E as ENDORSEMENTS_SELECT, b as lookingFor, c as connectLabel, l as lookingForText, f as formatDate } from '../../chunks/profile_GS1jz8Pr.mjs';
import { createClient } from '@supabase/supabase-js';
export { renderers } from '../../renderers.mjs';

const $$Astro$2 = createAstro("https://vibecoding.work");
const $$ProjectList = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$ProjectList;
  const { projects, ownerId } = Astro2.props;
  function hostname(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  }
  return renderTemplate`${projects.length > 0 && renderTemplate`${maybeRenderHead()}<section id="projects" class="card p-6 sm:p-9"${addAttribute(ownerId ?? "", "data-owner-id")}><p class="eyebrow mb-6">projects · ${projects.length}</p><ul class="space-y-3">${projects.map((project) => {
    const votes = (project.project_upvotes ?? []).filter((v) => v.voter);
    return renderTemplate`<li class="flex gap-4 rounded border border-line bg-raised/40 p-4 sm:p-5"><div class="w-14 h-14 shrink-0 rounded border border-line bg-raised overflow-hidden flex items-center justify-center font-mono font-bold text-[1.1rem]">${project.image_url ? renderTemplate`<img${addAttribute(project.image_url, "src")} alt="" loading="lazy" width="56" height="56" class="w-full h-full object-cover">` : project.title.trim()[0]?.toUpperCase()}</div><div class="flex-1 min-w-0"><h3 class="font-semibold text-[1.02rem] leading-snug">${project.link ? renderTemplate`<a${addAttribute(project.link, "href")} target="_blank" rel="noopener noreferrer" class="hover:text-acid transition-colors">${project.title}<span class="text-fog">↗</span></a>` : project.title}</h3>${project.description && renderTemplate`<p class="text-[0.9rem] text-fog leading-relaxed mt-1 whitespace-pre-wrap break-words">${project.description}</p>`}${project.link && renderTemplate`<p class="font-mono text-[0.7rem] text-[#5A5A6E] mt-2 truncate">${hostname(project.link)}</p>`}</div><!-- Upvote + who upvoted --><div class="upvote group/upvote relative shrink-0 self-start"${addAttribute(project.id, "data-project-id")}><button type="button" class="upvote-btn flex flex-col items-center justify-center gap-0.5 w-14 h-16 rounded border border-line bg-raised text-snow
                       hover:border-acid/60 aria-pressed:border-acid aria-pressed:bg-acid/10 aria-pressed:text-acid
                       disabled:cursor-default disabled:hover:border-line transition-colors" aria-pressed="false"${addAttribute(`Upvote ${project.title}`, "aria-label")}><svg width="14" height="14" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 2 11 9H1z"></path></svg><span class="upvote-count font-mono text-[0.85rem] font-semibold leading-none">${votes.length}</span></button><div class="hidden group-hover/upvote:block group-focus-within/upvote:block absolute right-0 top-full z-30 pt-2 w-64"><div class="rounded border border-line bg-surface shadow-2xl p-3"><p class="font-mono text-[0.62rem] tracking-[0.14em] uppercase text-fog mb-2 px-1.5">Upvoted by</p><ul class="upvote-voters space-y-0.5 max-h-56 overflow-y-auto">${votes.map((v) => renderTemplate`<li${addAttribute(v.user_id, "data-user-id")}><a${addAttribute(`/profile/${profileSlug(v.voter)}/`, "href")} class="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 hover:bg-raised transition-colors"><span class="w-6 h-6 shrink-0 rounded-md bg-raised border border-line flex items-center justify-center font-mono text-[0.6rem] font-bold">${initials(profileName(v.voter))}</span><span class="text-[0.85rem] truncate">${profileName(v.voter)}</span></a></li>`)}</ul><p${addAttribute(["upvote-empty text-[0.85rem] text-fog px-1.5 py-1", votes.length > 0 && "hidden"], "class:list")}>No upvotes yet — be the first.</p></div></div></div></li>`;
  })}</ul></section>`}<!-- Toast for upvote prompts / errors --><div id="upvote-toast" role="status" class="hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 items-center gap-3 rounded-full border border-line bg-surface/95 backdrop-blur px-5 py-3 shadow-2xl text-[0.9rem]"> <span id="upvote-toast-text"></span> <a id="upvote-toast-link" href="/submit" class="hidden text-acid font-medium hover:underline whitespace-nowrap"></a> </div> ${renderScript($$result, "/Users/pablovillalon/Documents/projects/vibecoding/src/components/ProjectList.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/components/ProjectList.astro", void 0);

const $$Astro$1 = createAstro("https://vibecoding.work");
const $$EndorsementList = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$EndorsementList;
  const { endorsements, profileId, ownerId, name } = Astro2.props;
  const visible = endorsements.filter((e) => e.mentor);
  function monthYear(iso) {
    return new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }
  return renderTemplate`${maybeRenderHead()}<section id="endorsements"${addAttribute(["card p-6 sm:p-9 scroll-mt-24", visible.length === 0 && "hidden"], "class:list")}${addAttribute(profileId, "data-profile-id")}${addAttribute(ownerId ?? "", "data-owner-id")}${addAttribute(name, "data-name")}> <div class="flex items-center justify-between gap-4 mb-6"> <p class="eyebrow">endorsements · <span id="endorsement-count">${visible.length}</span></p> <span class="font-mono text-[0.68rem] text-fog hidden sm:inline">from people in the community</span> </div> <!-- Owner tip while empty --> <div id="endorse-owner-tip" class="hidden rounded border border-dashed border-line p-5 text-[0.92rem] text-fog leading-relaxed"> <p class="text-snow font-medium mb-1">🌱 No endorsements yet</p>
Built something with someone here, or helped each other out? Send them this page's link —
    they can vouch for you right here. It's the first reference on your résumé.
</div> <ul id="endorsement-list" class="space-y-3"> ${visible.map((e) => {
    const mentorName = profileName(e.mentor);
    const mentorHeadline = profileHeadline(e.mentor);
    return renderTemplate`<li class="endorsement rounded border border-line bg-raised/40 p-4 sm:p-5"${addAttribute(e.id, "data-id")}${addAttribute(e.mentor_user_id, "data-mentor-user-id")}${addAttribute(JSON.stringify(e.strengths), "data-strengths")}${addAttribute(e.message ?? "", "data-message")}> <div class="flex items-start gap-3"> <a${addAttribute(`/profile/${profileSlug(e.mentor)}/`, "href")} class="avatar-ring w-10 h-10 shrink-0" aria-hidden="true" tabindex="-1"> <span class="avatar-inner text-[0.72rem]"> ${e.mentor.image_url ? renderTemplate`<img${addAttribute(e.mentor.image_url, "src")} alt="" loading="lazy" class="w-full h-full object-cover">` : initials(mentorName)} </span> </a> <div class="flex-1 min-w-0"> <p class="leading-snug"> <a${addAttribute(`/profile/${profileSlug(e.mentor)}/`, "href")} class="font-semibold hover:text-acid transition-colors">${mentorName}</a> </p> ${mentorHeadline && renderTemplate`<p class="text-[0.8rem] text-fog truncate">${mentorHeadline}</p>`} </div> <span class="font-mono text-[0.65rem] text-[#5A5A6E] shrink-0 mt-1">${monthYear(e.created_at)}</span> </div> ${e.strengths.length > 0 && renderTemplate`<div class="flex flex-wrap gap-1.5 mt-3"> ${e.strengths.map((s) => renderTemplate`<span class="chip chip-acid">${strengthEmoji(s)} ${s}</span>`)} </div>`} ${e.message && renderTemplate`<p class="text-[0.95rem] text-snow/85 leading-relaxed mt-3 whitespace-pre-wrap break-words">“${e.message}”</p>`} <div class="endorsement-actions hidden gap-4 mt-3 font-mono text-[0.68rem]"> <button type="button" class="endorsement-edit hidden text-acid hover:underline">Edit</button> <button type="button" class="endorsement-remove text-fog hover:text-pink transition-colors">Remove</button> </div> </li>`;
  })} </ul> <!-- Endorse form — shown to members viewing someone else's profile --> <form id="endorse-form" class="hidden mt-6 rounded border border-acid/30 bg-acid/5 p-5 sm:p-6" novalidate> <p class="font-semibold text-[1.05rem]">🤝 <span id="endorse-heading">Endorse ${name}</span></p> <p class="text-fog text-[0.9rem] mt-1 leading-relaxed">
Worked with ${name} or seen their projects up close? Vouch for them — a few kind words help someone get hired.
</p> <p class="field-label mt-5 mb-2.5">What stood out? <span class="normal-case tracking-normal text-[#5A5A6E]">(pick up to 3)</span></p> <div id="endorse-strengths" class="flex flex-wrap gap-2"> ${STRENGTHS.map((s) => renderTemplate`<label class="pill-option"> <input type="checkbox" name="strengths"${addAttribute(s.label, "value")}> <span>${s.emoji} ${s.label}</span> </label>`)} </div> <label for="endorse-message" class="field-label mt-5 mb-2 block">A few words <span class="normal-case tracking-normal text-[#5A5A6E]">(optional)</span></label> <textarea id="endorse-message" rows="3" maxlength="280" class="field leading-relaxed resize-y"${addAttribute(`e.g. I built a side project with ${name} \u2014 great questions, clean code and always happy to help others.`, "placeholder")}></textarea> <p class="field-hint text-right mt-1"><span id="endorse-chars">0</span>/280</p> <p id="endorse-error" class="hidden banner-error mt-3"></p> <div class="flex flex-wrap items-center gap-4 mt-4"> <button type="submit" id="endorse-submit" class="btn-primary">Publish endorsement →</button> <button type="button" id="endorse-withdraw" class="hidden text-fog hover:text-pink text-[0.88rem] transition-colors">Withdraw my endorsement</button> </div> </form> <p id="endorse-thanks" class="hidden mt-6 rounded border border-acid/30 bg-acid/5 p-5 text-[0.95rem]">
🎉 Thanks for vouching for ${name}! That means a lot to someone starting out.
</p> </section> ${renderScript($$result, "/Users/pablovillalon/Documents/projects/vibecoding/src/components/EndorsementList.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/components/EndorsementList.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://vibecoding.work");
const prerender = false;
const $$slug = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { slug } = Astro2.params;
  const idMatch = slug?.match(/([0-9a-f]{8})$/i);
  if (!idMatch) return Astro2.redirect("/");
  const idPrefix = idMatch[1].toLowerCase();
  const supabaseUrl = undefined                                   ;
  const supabaseKey = undefined                                        ;
  let profile = null;
  try {
    const db = createClient(supabaseUrl, supabaseKey);
    const { data } = await db.from("jobs").select("*").gte("id", `${idPrefix}-0000-0000-0000-000000000000`).lte("id", `${idPrefix}-ffff-ffff-ffff-ffffffffffff`).limit(1).maybeSingle();
    profile = data ?? null;
  } catch {
  }
  if (!profile) return Astro2.redirect("/");
  const canonicalSlug = profileSlug(profile);
  if (slug !== canonicalSlug) {
    return Astro2.redirect(`/profile/${canonicalSlug}/`, 301);
  }
  let projects = [];
  try {
    const db = createClient(supabaseUrl, supabaseKey);
    const { data, error } = await db.from("projects").select(PROJECTS_SELECT).eq("profile_id", profile.id).order("position");
    if (!error && data) projects = data;
  } catch {
  }
  let endorsements = [];
  try {
    const db = createClient(supabaseUrl, supabaseKey);
    const { data, error } = await db.from("endorsements").select(ENDORSEMENTS_SELECT).eq("profile_id", profile.id).order("created_at", { ascending: false });
    if (!error && data) endorsements = data.filter((e) => e.mentor);
  } catch {
  }
  const canonicalUrl = `https://vibecoding.work/profile/${canonicalSlug}/`;
  const name = profileName(profile);
  const headline = profileHeadline(profile);
  const want = lookingFor(profile.employment_type);
  const connect = connectLabel(profile.link, name);
  const locations = (profile.locations ?? []).filter((l) => profile.is_remote !== true || l !== "Worldwide");
  const schemaProfilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": canonicalUrl,
    url: canonicalUrl,
    dateCreated: profile.created_at,
    mainEntity: {
      "@type": "Person",
      name,
      description: profile.description,
      ...headline ? { jobTitle: headline } : {},
      url: profile.link,
      sameAs: [profile.link],
      ...profile.image_url ? { image: profile.image_url } : {},
      ...locations.length > 0 ? { homeLocation: { "@type": "Place", name: locations.join(", ") } } : {}
    }
  };
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": headline ? `${name} — ${headline} · vibecoding.work` : `${name} · vibecoding.work`, "description": profile.description.substring(0, 160), "ogImage": profile.image_url ?? "/og.png", "type": "profile" }, { "default": async ($$result2) => renderTemplate`  ${renderComponent($$result2, "Header", $$Header, {})} ${maybeRenderHead()}<main class="relative"> <div class="absolute inset-x-0 top-0 h-[380px] grid-bg pointer-events-none"></div> <div class="orb w-[460px] h-[460px] bg-violet -top-56 -left-32 !opacity-35"></div> <div class="orb w-[320px] h-[320px] bg-acid -top-24 right-0 !opacity-15"></div> <div class="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8"> <!-- Back + owner/admin actions --> <div class="flex items-center justify-between gap-4 mb-10"> <a href="/#builders" class="text-fog hover:text-snow transition-colors text-[0.9rem]">← All builders</a> <div id="owner-bar"${addAttribute(profile.user_id ?? "", "data-owner-id")} class="hidden items-center gap-3 rounded-full border border-line bg-surface/80 pl-4 pr-1.5 py-1.5 font-mono text-[0.72rem]"> <span id="owner-label" class="text-fog">your profile</span> <button id="delete-btn"${addAttribute(profile.id, "data-profile-id")} class="text-pink hover:underline px-1">Delete</button> <a${addAttribute(`/edit?id=${profile.id}`, "href")} class="btn-primary !py-1.5 !px-3.5 !text-[0.78rem]">Edit profile</a> </div> </div> <!-- Profile header --> <section class="fade-in flex flex-col sm:flex-row gap-6 sm:gap-8 sm:items-center"> <div class="avatar-ring w-24 h-24 sm:w-32 sm:h-32 shrink-0"> <div id="avatar" class="avatar-inner text-[2rem] sm:text-[2.5rem]"${addAttribute(initials(name), "data-initials")}> ${profile.image_url ? renderTemplate`<img${addAttribute(profile.image_url, "src")}${addAttribute(name, "alt")} class="w-full h-full object-cover">` : initials(name)} </div> </div> <div class="min-w-0"> <span class="eyebrow">builder profile</span> <h1 class="font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2.2rem,5.5vw,3.6rem)] mt-2">${name}</h1> ${headline && renderTemplate`<p class="text-[1.15rem] sm:text-[1.35rem] text-fog leading-snug mt-2">${headline}</p>`} <div class="flex flex-wrap gap-2 mt-4"> <span class="chip chip-acid !text-[0.75rem] !py-1.5 !px-3">${want.emoji} ${lookingForText(profile.employment_type)}</span> ${endorsements.length > 0 && renderTemplate`<a href="#endorsements" class="chip chip-acid !text-[0.75rem] !py-1.5 !px-3 hover:!bg-acid/20 transition-colors">
⭐ Endorsed by ${endorsements.length} member${endorsements.length !== 1 ? "s" : ""} </a>`} ${profile.is_remote === true && renderTemplate`<span class="chip !text-[0.75rem] !py-1.5 !px-3">🌍 Open to remote</span>`} ${locations.map((loc) => renderTemplate`<span class="chip !text-[0.75rem] !py-1.5 !px-3">📍 ${loc}</span>`)} </div> </div> </section> <div class="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-6 mt-12 items-start"> <div class="space-y-6 min-w-0"> <!-- About --> <article class="card p-6 sm:p-9"> <p class="eyebrow mb-5">about ${name.toLowerCase()}</p> <p class="text-[1rem] sm:text-[1.05rem] leading-[1.8] text-snow/85 whitespace-pre-wrap break-words">${profile.description}</p> <div class="flex flex-wrap items-center gap-3 mt-10 pt-6 border-t border-line"> <a${addAttribute(profile.link, "href")} target="_blank" rel="noopener noreferrer" class="btn-primary"> ${connect} ↗
</a> <button id="share-btn" class="btn-ghost">Copy link</button> </div> </article> ${renderComponent($$result2, "EndorsementList", $$EndorsementList, { "endorsements": endorsements, "profileId": profile.id, "ownerId": profile.user_id, "name": name })} ${renderComponent($$result2, "ProjectList", $$ProjectList, { "projects": projects, "ownerId": profile.user_id })} </div> <!-- Community sidebar --> <aside class="lg:sticky lg:top-24 space-y-4"> <div class="card relative overflow-hidden p-6"> <div class="orb w-[220px] h-[220px] bg-violet -top-24 -right-16 !opacity-30"></div> <p class="relative text-[1.6rem]">🤝</p> <p class="relative font-semibold text-[1.15rem] mt-3">Help ${name} get hired</p> <p class="relative text-fog text-[0.9rem] leading-relaxed mt-2">
Connect, upvote their projects, endorse them or share a job lead. In this community, one introduction can change everything.
</p> <a${addAttribute(profile.link, "href")} target="_blank" rel="noopener noreferrer" class="relative inline-flex items-center gap-1.5 mt-5 text-acid font-medium text-[0.92rem] hover:underline underline-offset-4"> ${connect} ↗
</a> </div> <dl class="card p-6 space-y-4 text-[0.9rem]"> <div class="flex justify-between gap-4"> <dt class="text-fog">Joined</dt> <dd class="font-mono text-[0.82rem]">${formatDate(profile.created_at)}</dd> </div> <div class="flex justify-between gap-4"> <dt class="text-fog">${want.role ? "Role" : "Looking for"}</dt> <dd class="font-mono text-[0.82rem]">${want.label}</dd> </div> </dl> <a href="/submit" class="block rounded border border-dashed border-line hover:border-acid/50 p-5 text-center transition-colors"> <p class="text-[0.9rem] text-fog">AI developer or vibecoder?</p> <p class="font-semibold mt-1">Drop your profile too <span class="text-acid">→</span></p> </a> </aside> </div> </div> </main> ${renderComponent($$result2, "Footer", $$Footer, {})} `, "head": async ($$result2) => renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "slot": "head" }, { "default": async ($$result3) => renderTemplate(_a || (_a = __template([' <script type="application/ld+json">', "</script> "])), unescapeHTML(JSON.stringify(schemaProfilePage))) })}` })} ${renderScript($$result, "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/profile/[slug].astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/profile/[slug].astro", void 0);
const $$file = "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/profile/[slug].astro";
const $$url = "/profile/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
