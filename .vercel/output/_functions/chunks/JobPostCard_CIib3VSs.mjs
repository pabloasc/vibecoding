import { e as createAstro, f as createComponent, m as maybeRenderHead, h as addAttribute, r as renderTemplate } from './astro/server_FsE8SzUp.mjs';
import 'piccolore';
import 'clsx';
import { a as jobType, f as formatSalary, j as jobPostSlug } from './jobPost_wl7F7crh.mjs';
import { d as isNew, f as formatDate } from './profile_GS1jz8Pr.mjs';

const $$Astro = createAstro("https://vibecoding.work");
const $$JobPostCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$JobPostCard;
  const { job, index = 0 } = Astro2.props;
  const type = jobType(job.employment_type);
  const salary = formatSalary(job);
  const locations = (job.locations ?? []).filter(Boolean);
  const where = locations.length > 2 ? `${locations[0]}, ${locations[1]} +${locations.length - 2}` : locations.join(", ");
  return renderTemplate`${maybeRenderHead()}<article class="card card-hover fade-in group relative flex gap-4 p-5 sm:p-6"${addAttribute(`animation-delay:${Math.min(index, 12) * 40}ms`, "style")}> <div class="w-14 h-14 shrink-0 rounded border border-line bg-raised overflow-hidden flex items-center justify-center font-mono font-bold text-[1.1rem]"> ${job.image_url ? renderTemplate`<img${addAttribute(job.image_url, "src")} alt="" loading="lazy" width="56" height="56" class="w-full h-full object-contain p-1.5">` : job.name.trim()[0]?.toUpperCase()} </div> <div class="flex-1 min-w-0"> <div class="flex items-start justify-between gap-3"> <div class="min-w-0"> <h3 class="font-semibold text-[1.05rem] leading-snug group-hover:text-acid transition-colors">${job.title}</h3> <p class="text-[0.88rem] text-fog mt-0.5">${job.name}</p> </div> ${isNew(job.created_at) && renderTemplate`<span class="chip chip-new shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-void/70 vc-pulse"></span>New</span>`} </div> <div class="flex flex-wrap gap-1.5 mt-3"> <span class="chip">${type.emoji} ${type.label}</span> ${job.is_remote === true && renderTemplate`<span class="chip">🌍 Remote${where ? ` \xB7 ${where}` : ""}</span>`} ${job.is_remote !== true && where && renderTemplate`<span class="chip">📍 ${where}</span>`} ${salary && renderTemplate`<span class="chip chip-acid">💰 ${salary}</span>`} </div> <p class="font-mono text-[0.66rem] text-[#5A5A6E] mt-3">Posted ${formatDate(job.created_at)}</p> </div> <a${addAttribute(`/jobs/${jobPostSlug(job)}/`, "href")} class="absolute inset-0 z-0 rounded"${addAttribute(`${job.title} at ${job.name}`, "aria-label")}></a> </article>`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/components/JobPostCard.astro", void 0);

export { $$JobPostCard as $ };
