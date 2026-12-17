import { e as createAstro, f as createComponent, k as renderComponent, l as renderScript, r as renderTemplate, o as renderSlot, p as renderHead, u as unescapeHTML, m as maybeRenderHead, h as addAttribute } from './astro/server_FsE8SzUp.mjs';
import 'piccolore';
/* empty css                        */
import 'clsx';

const $$Astro$1 = createAstro("https://vibecoding.work");
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Index;
  const propsStr = JSON.stringify(Astro2.props);
  const paramsStr = JSON.stringify(Astro2.params);
  return renderTemplate`${renderComponent($$result, "vercel-analytics", "vercel-analytics", { "data-props": propsStr, "data-params": paramsStr, "data-pathname": Astro2.url.pathname })} ${renderScript($$result, "/Users/pablovillalon/Documents/projects/vibecoding/node_modules/@vercel/analytics/dist/astro/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/node_modules/@vercel/analytics/dist/astro/index.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://vibecoding.work");
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const {
    title = "AI Developer & Vibe Coding Jobs + Community | vibecoding.work",
    description = "Find AI developer and vibe coding jobs, freelance work and internships. Join a free community of AI developers and vibecoders who help each other get hired.",
    ogImage = "/og.png",
    noindex = false,
    type = "website",
    canonical: canonicalPath
  } = Astro2.props;
  const siteURL = Astro2.site ?? new URL("https://vibecoding.work");
  const canonical = new URL(canonicalPath ?? Astro2.url.pathname, siteURL).href;
  const ogImageAbs = new URL(ogImage, siteURL).href;
  const schemaWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "vibecoding.work",
    url: siteURL.href,
    description: "AI developer and vibe coding jobs, plus a community of AI developers and vibecoders helping each other get hired."
  };
  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "vibecoding.work",
    url: siteURL.href,
    logo: new URL("/images/logo.png", siteURL).href,
    description: "A community of AI developers and vibecoders helping each other get hired.",
    sameAs: [
      "https://vibecoding.work"
    ]
  };
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator"', "><!-- \u2500\u2500 Primary \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 --><title>", '</title><meta name="description"', '><link rel="canonical"', ">", '<!-- \u2500\u2500 Open Graph \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 --><meta property="og:type"', '><meta property="og:url"', '><meta property="og:title"', '><meta property="og:description"', '><meta property="og:image"', ">", "", "", '<meta property="og:image:alt" content="vibecoding.work \u2014 AI developer and vibe coding jobs, and a community of AI developers and vibecoders"><meta property="og:site_name" content="vibecoding.work"><meta property="og:locale" content="en_US"><!-- \u2500\u2500 Twitter / X Card \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"', '><meta name="twitter:description"', '><meta name="twitter:image"', `><!-- \u2500\u2500 Icons \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 --><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/images/logo.png"><meta name="theme-color" content="#FFFFFF"><!-- \u2500\u2500 Sitemap discovery \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 --><link rel="sitemap" href="/sitemap.xml"><link rel="alternate" type="text/plain" title="LLMs.txt \u2014 plain-text builder directory" href="/llms.txt"><!-- \u2500\u2500 Fonts \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap" onload="this.onload=null;this.rel='stylesheet'">`, '<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap"></noscript><!-- \u2500\u2500 JSON-LD: WebSite + Organization \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 --><script type="application/ld+json">', '<\/script><script type="application/ld+json">', "<\/script><!-- \u2500\u2500 Additional slots for page-level JSON-LD \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->", "<!-- \u2500\u2500 Vercel Web Analytics \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->", "", '</head> <body class="bg-void text-snow min-h-screen overflow-x-hidden"> ', " </body></html>"])), addAttribute(Astro2.generator, "content"), title, addAttribute(description, "content"), addAttribute(canonical, "href"), noindex ? renderTemplate`<meta name="robots" content="noindex, nofollow">` : renderTemplate`<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`, addAttribute(type, "content"), addAttribute(canonical, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(ogImageAbs, "content"), ogImage === "/og.png" && renderTemplate`<meta property="og:image:width" content="1200">`, ogImage === "/og.png" && renderTemplate`<meta property="og:image:height" content="630">`, ogImage === "/og.png" && renderTemplate`<meta property="og:image:type" content="image/png">`, addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(ogImageAbs, "content"), maybeRenderHead(), unescapeHTML(JSON.stringify(schemaWebsite)), unescapeHTML(JSON.stringify(schemaOrg)), renderSlot($$result, $$slots["head"]), renderComponent($$result, "Analytics", $$Index, {}), renderHead(), renderSlot($$result, $$slots["default"]));
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/layouts/Layout.astro", void 0);

const $$Header = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header class="sticky top-0 z-50 border-b border-line bg-void/95 backdrop-blur"> <div class="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 h-[64px] flex items-center justify-between gap-3"> <!-- Logo + wordmark --> <a href="/" class="flex items-center gap-2.5 group shrink-0" aria-label="vibecoding.work home"> <img src="/images/logo.png" alt="" class="h-6 w-auto object-contain group-hover:rotate-[-8deg] transition-transform duration-300"> <span class="font-display text-[1.45rem] leading-none tracking-[-0.01em]">
vibecoding<span class="text-acid">.work</span> </span> </a> <!-- Nav --> <nav class="flex items-center gap-1 sm:gap-2"> <a href="/jobs/" class="nav-link hidden md:block text-[0.88rem] text-fog hover:text-snow px-3 py-2 transition-colors font-medium">
Jobs
</a> <a href="/#builders" class="nav-link hidden md:block text-[0.88rem] text-fog hover:text-snow px-3 py-2 transition-colors font-medium">
Builders
</a> <a href="/#how" class="nav-link hidden lg:block text-[0.88rem] text-fog hover:text-snow px-3 py-2 transition-colors font-medium">
How it works
</a> <a href="/#community" class="nav-link hidden lg:block text-[0.88rem] text-fog hover:text-snow px-3 py-2 transition-colors font-medium">
Community
</a> <a href="/post-job" class="nav-link hidden sm:block text-[0.88rem] font-semibold text-acid hover:underline underline-offset-4 px-3 py-2">
Post a job
</a> <!-- Label depends on auth state (set by the script below); invisible until known so it never flashes the wrong text --> <a id="header-cta" href="/submit" class="btn-primary invisible !py-2 !px-4 !text-[0.85rem] ml-1"> <span id="header-cta-label"><span class="sm:hidden">Join</span><span class="hidden sm:inline">Join the community</span></span> <span aria-hidden="true">→</span> </a> <!-- Auth status --> <div id="auth-nav" class="hidden items-center gap-2 ml-1"> <span id="auth-username" class="hidden sm:block text-[0.78rem] text-fog"></span> <button id="auth-signout" class="text-[0.78rem] text-fog hover:text-pink transition-colors whitespace-nowrap">
Sign out
</button> </div> </nav> </div> <!-- Reminder for signed-in members whose profile isn't live yet (shown by the script; not on the form itself) --> <div id="finish-banner" class="hidden border-t border-line bg-raised"> <div class="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-2.5 flex items-center justify-between gap-3 text-[0.88rem]"> <a href="/submit" class="flex items-center gap-2 min-w-0 hover:underline underline-offset-4"> <span class="w-1.5 h-1.5 rounded-full bg-acid vc-pulse shrink-0"></span> <span class="truncate"><span class="text-snow font-medium">Your profile isn't live yet.</span> <span class="text-fog hidden sm:inline">Two minutes and you're on the board —</span> <span class="text-acid font-medium">continue →</span></span> </a> <button id="finish-banner-close" class="text-fog hover:text-snow shrink-0" aria-label="Dismiss">✕</button> </div> </div> </header> ${renderScript($$result, "/Users/pablovillalon/Documents/projects/vibecoding/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/components/Header.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  return renderTemplate`${maybeRenderHead()}<footer class="relative mt-24 border-t-2 border-snow overflow-hidden"> <div class="orb w-[420px] h-[220px] bg-violet -bottom-32 left-1/2 -translate-x-1/2 !opacity-20"></div> <div class="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-12 grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]"> <!-- Brand --> <div> <a href="/" class="inline-flex items-center gap-2.5 group mb-4" aria-label="vibecoding.work home"> <img src="/images/logo.png" alt="" class="h-6 w-auto opacity-90 group-hover:opacity-100 transition-opacity"> <span class="font-display text-[1.35rem] leading-none">
vibecoding<span class="text-acid">.work</span> </span> </a> <p class="text-[0.9rem] text-fog leading-relaxed max-w-xs">
A community of AI developers and vibecoders helping each other land their first real job. Connect, share, be part of something.
</p> <p class="text-[0.85rem] text-fog mt-3">
Profiles and job posts are featured on
<a href="https://vibecoders.co" class="text-acid font-semibold hover:underline underline-offset-4" target="_blank" rel="noopener">vibecoders.co</a>.
</p> </div> <!-- Builders --> <div class="flex flex-col gap-2.5"> <p class="font-mono text-[0.68rem] tracking-[0.16em] uppercase text-snow mb-1">Community</p> <a href="/submit" class="text-[0.9rem] text-fog hover:text-acid transition-colors">Join the community</a> <a href="/#builders" class="text-[0.9rem] text-fog hover:text-snow transition-colors">Meet the builders</a> <a href="/#how" class="text-[0.9rem] text-fog hover:text-snow transition-colors">How it works</a> </div> <!-- Jobs --> <div class="flex flex-col gap-2.5"> <p class="font-mono text-[0.68rem] tracking-[0.16em] uppercase text-snow mb-1">Jobs</p> <a href="/jobs/" class="text-[0.9rem] text-fog hover:text-snow transition-colors">AI developer jobs</a> <a href="/post-job" class="text-[0.9rem] text-fog hover:text-acid transition-colors">Post a job — free</a> </div> </div> <div class="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-6 border-t border-line/60 flex flex-col sm:flex-row gap-2 justify-between"> <span class="font-mono text-[0.68rem] text-[#5A5A6E]">© ${year} vibecoding.work</span> <span class="font-mono text-[0.68rem] text-[#5A5A6E]">Built with vibes <span class="text-acid">✦</span> and a lot of tokens</span> </div> </footer>`;
}, "/Users/pablovillalon/Documents/projects/vibecoding/src/components/Footer.astro", void 0);

export { $$Layout as $, $$Header as a, $$Footer as b };
