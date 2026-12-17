import { e as createAstro, f as createComponent, m as maybeRenderHead, h as addAttribute, r as renderTemplate } from './astro/server_FsE8SzUp.mjs';
import 'piccolore';
import 'clsx';
import { p as profileSlug } from './slug_DwvIPRVr.mjs';
import { b as lookingFor, e as locationLabel, g as endorsementCount, a as profileName, p as profileHeadline, d as isNew, i as initials, f as formatDate } from './profile_GS1jz8Pr.mjs';

const $$Astro = createAstro("https://vibecoding.work");
const $$ProfileCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ProfileCard;
  const { profile: p, index = 0 } = Astro2.props;
  const want = p ? lookingFor(p.employment_type) : null;
  const loc = p ? locationLabel(p) : null;
  const endorsed = p ? endorsementCount(p) : 0;
  const name = p ? profileName(p) : "";
  const headline = p ? profileHeadline(p) : "";
  const href = p ? `/profile/${profileSlug(p)}/` : void 0;
  return renderTemplate`${maybeRenderHead()}<article class="p-card card card-hover fade-in group flex flex-col p-5 sm:p-6"${addAttribute(p ? `animation-delay:${Math.min(index, 12) * 40}ms` : void 0, "style")}${addAttribute(p?.created_at, "data-created-at")}> <span${addAttribute(["p-new chip chip-new absolute top-4 right-4", !(p && isNew(p.created_at)) && "hidden"], "class:list")}> <span class="w-1.5 h-1.5 rounded-full bg-void/70 vc-pulse"></span>New
</span> <div class="flex items-start gap-4 pr-14"> <div class="avatar-ring w-14 h-14 shrink-0"> <div class="p-avatar avatar-inner text-[1rem]"> ${p && (p.image_url ? renderTemplate`<img${addAttribute(p.image_url, "src")} alt="" loading="lazy" width="56" height="56" class="w-full h-full object-cover">` : initials(name))} </div> </div> <div class="min-w-0"> <h3 class="p-name font-semibold text-[1.1rem] leading-snug text-snow truncate group-hover:text-acid transition-colors">${name}</h3> <p${addAttribute(["p-title text-[0.85rem] text-fog leading-snug line-clamp-2 mt-0.5", p && !headline && "hidden"], "class:list")}>${headline}</p> <span class="p-want chip chip-acid mt-2">${want && `${want.emoji} ${want.label}`}</span> </div> </div> <p class="p-desc text-[0.9rem] text-fog leading-relaxed line-clamp-3 mt-4">${p?.description}</p> <div class="p-tags flex flex-wrap gap-1.5 mt-4"> ${endorsed > 0 && renderTemplate`<span class="chip chip-acid">⭐ ${endorsed} endorsement${endorsed !== 1 ? "s" : ""}</span>`} ${p?.is_remote === true && renderTemplate`<span class="chip">🌍 Open to remote</span>`} ${loc && renderTemplate`<span class="chip">📍 ${loc}</span>`} </div> <div class="flex items-center justify-between mt-auto pt-5"> <span class="p-date font-mono text-[0.68rem] text-[#5A5A6E]">${p && `Joined ${formatDate(p.created_at)}`}</span> <span class="font-mono text-[0.72rem] text-snow/80 group-hover:text-acid border-b border-line group-hover:border-acid pb-px transition-colors" aria-hidden="true">
View profile →
</span> </div> <!-- Full-card tap target --> <a${addAttribute(href, "href")} class="p-card-link absolute inset-0 z-0 rounded"${addAttribute(p ? `View ${name}'s profile` : void 0, "aria-label")}></a> </article>`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/components/ProfileCard.astro", void 0);

export { $$ProfileCard as $ };
