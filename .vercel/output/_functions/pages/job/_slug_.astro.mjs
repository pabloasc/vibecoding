import { e as createAstro, f as createComponent } from '../../chunks/astro/server_FsE8SzUp.mjs';
import 'piccolore';
import 'clsx';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("https://vibecoding.work");
const prerender = false;
const $$slug = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { slug } = Astro2.params;
  return Astro2.redirect(slug ? `/profile/${slug}/` : "/", 301);
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/job/[slug].astro", void 0);

const $$file = "/Users/pablovillalon/Documents/projects/vibecoding/src/pages/job/[slug].astro";
const $$url = "/job/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$slug,
	file: $$file,
	prerender,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
