import 'piccolore';
import { q as decodeKey } from './chunks/astro/server_FsE8SzUp.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_CBbSUCKE.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///Users/pablovillalon/Documents/projects/vibecoding/","cacheDir":"file:///Users/pablovillalon/Documents/projects/vibecoding/node_modules/.astro/","outDir":"file:///Users/pablovillalon/Documents/projects/vibecoding/dist/","srcDir":"file:///Users/pablovillalon/Documents/projects/vibecoding/src/","publicDir":"file:///Users/pablovillalon/Documents/projects/vibecoding/public/","buildClientDir":"file:///Users/pablovillalon/Documents/projects/vibecoding/dist/client/","buildServerDir":"file:///Users/pablovillalon/Documents/projects/vibecoding/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"404.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/404","isIndex":false,"type":"page","pattern":"^\\/404\\/?$","segments":[[{"content":"404","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/404.astro","pathname":"/404","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"edit/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/edit","isIndex":false,"type":"page","pattern":"^\\/edit\\/?$","segments":[[{"content":"edit","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/edit.astro","pathname":"/edit","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"llms.txt","links":[],"scripts":[],"styles":[],"routeData":{"route":"/llms.txt","isIndex":false,"type":"endpoint","pattern":"^\\/llms\\.txt\\/?$","segments":[[{"content":"llms.txt","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/llms.txt.ts","pathname":"/llms.txt","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"post-job/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/post-job","isIndex":false,"type":"page","pattern":"^\\/post-job\\/?$","segments":[[{"content":"post-job","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/post-job.astro","pathname":"/post-job","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"sitemap.xml","links":[],"scripts":[],"styles":[],"routeData":{"route":"/sitemap.xml","isIndex":false,"type":"endpoint","pattern":"^\\/sitemap\\.xml\\/?$","segments":[[{"content":"sitemap.xml","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/sitemap.xml.ts","pathname":"/sitemap.xml","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"submit/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/submit","isIndex":false,"type":"page","pattern":"^\\/submit\\/?$","segments":[[{"content":"submit","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/submit.astro","pathname":"/submit","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/job/[slug]","isIndex":false,"type":"page","pattern":"^\\/job\\/([^/]+?)\\/?$","segments":[[{"content":"job","dynamic":false,"spread":false}],[{"content":"slug","dynamic":true,"spread":false}]],"params":["slug"],"component":"src/pages/job/[slug].astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/edit.BLAdpISf.css"}],"routeData":{"route":"/jobs/[slug]","isIndex":false,"type":"page","pattern":"^\\/jobs\\/([^/]+?)\\/?$","segments":[[{"content":"jobs","dynamic":false,"spread":false}],[{"content":"slug","dynamic":true,"spread":false}]],"params":["slug"],"component":"src/pages/jobs/[slug].astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/edit.BLAdpISf.css"},{"type":"inline","content":".pill-link[data-astro-cid-yu7srdu6]{display:inline-flex;align-items:center;gap:.4rem;font-size:.85rem;color:var(--color-snow);background:#fff;border:1px solid #D4D4D4;padding:.5rem .9rem;border-radius:3px;transition:border-color .15s ease,background .15s ease,color .15s ease}.pill-link[data-astro-cid-yu7srdu6]:hover{border-color:var(--color-snow)}.pill-link[data-astro-cid-yu7srdu6].is-active{color:#fff;background:var(--color-snow);border-color:var(--color-snow);font-weight:600}\n"}],"routeData":{"route":"/jobs","isIndex":true,"type":"page","pattern":"^\\/jobs\\/?$","segments":[[{"content":"jobs","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/jobs/index.astro","pathname":"/jobs","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/edit.BLAdpISf.css"}],"routeData":{"route":"/profile/[slug]","isIndex":false,"type":"page","pattern":"^\\/profile\\/([^/]+?)\\/?$","segments":[[{"content":"profile","dynamic":false,"spread":false}],[{"content":"slug","dynamic":true,"spread":false}]],"params":["slug"],"component":"src/pages/profile/[slug].astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/edit.BLAdpISf.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"site":"https://vibecoding.work","base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/Users/pablovillalon/Documents/projects/vibecoding/src/pages/404.astro",{"propagation":"none","containsHead":true}],["/Users/pablovillalon/Documents/projects/vibecoding/src/pages/edit.astro",{"propagation":"none","containsHead":true}],["/Users/pablovillalon/Documents/projects/vibecoding/src/pages/index.astro",{"propagation":"none","containsHead":true}],["/Users/pablovillalon/Documents/projects/vibecoding/src/pages/jobs/[slug].astro",{"propagation":"none","containsHead":true}],["/Users/pablovillalon/Documents/projects/vibecoding/src/pages/jobs/index.astro",{"propagation":"none","containsHead":true}],["/Users/pablovillalon/Documents/projects/vibecoding/src/pages/post-job.astro",{"propagation":"none","containsHead":true}],["/Users/pablovillalon/Documents/projects/vibecoding/src/pages/profile/[slug].astro",{"propagation":"none","containsHead":true}],["/Users/pablovillalon/Documents/projects/vibecoding/src/pages/submit.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:src/pages/404@_@astro":"pages/404.astro.mjs","\u0000@astro-page:src/pages/edit@_@astro":"pages/edit.astro.mjs","\u0000@astro-page:src/pages/job/[slug]@_@astro":"pages/job/_slug_.astro.mjs","\u0000@astro-page:src/pages/jobs/[slug]@_@astro":"pages/jobs/_slug_.astro.mjs","\u0000@astro-page:src/pages/jobs/index@_@astro":"pages/jobs.astro.mjs","\u0000@astro-page:src/pages/llms.txt@_@ts":"pages/llms.txt.astro.mjs","\u0000@astro-page:src/pages/post-job@_@astro":"pages/post-job.astro.mjs","\u0000@astro-page:src/pages/profile/[slug]@_@astro":"pages/profile/_slug_.astro.mjs","\u0000@astro-page:src/pages/sitemap.xml@_@ts":"pages/sitemap.xml.astro.mjs","\u0000@astro-page:src/pages/submit@_@astro":"pages/submit.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_Kq_wyGyZ.mjs","/Users/pablovillalon/Documents/projects/vibecoding/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_DRg1J_aW.mjs","/Users/pablovillalon/Documents/projects/vibecoding/src/pages/edit.astro?astro&type=script&index=0&lang.ts":"_astro/edit.astro_astro_type_script_index_0_lang.DpKlLjsS.js","/Users/pablovillalon/Documents/projects/vibecoding/src/pages/jobs/[slug].astro?astro&type=script&index=0&lang.ts":"_astro/_slug_.astro_astro_type_script_index_0_lang.BUKtbFF0.js","/Users/pablovillalon/Documents/projects/vibecoding/src/pages/post-job.astro?astro&type=script&index=0&lang.ts":"_astro/post-job.astro_astro_type_script_index_0_lang.CQOMfrTp.js","/Users/pablovillalon/Documents/projects/vibecoding/src/pages/profile/[slug].astro?astro&type=script&index=0&lang.ts":"_astro/_slug_.astro_astro_type_script_index_0_lang.BttDc-yk.js","/Users/pablovillalon/Documents/projects/vibecoding/src/pages/submit.astro?astro&type=script&index=0&lang.ts":"_astro/submit.astro_astro_type_script_index_0_lang.CjEoHsoo.js","/Users/pablovillalon/Documents/projects/vibecoding/src/pages/index.astro?astro&type=script&index=0&lang.ts":"_astro/index.astro_astro_type_script_index_0_lang.mGV0A3Mw.js","/Users/pablovillalon/Documents/projects/vibecoding/src/components/Header.astro?astro&type=script&index=0&lang.ts":"_astro/Header.astro_astro_type_script_index_0_lang.BklkIAr-.js","/Users/pablovillalon/Documents/projects/vibecoding/src/components/SocialButtons.astro?astro&type=script&index=0&lang.ts":"_astro/SocialButtons.astro_astro_type_script_index_0_lang.isUyT57F.js","/Users/pablovillalon/Documents/projects/vibecoding/src/components/ProjectList.astro?astro&type=script&index=0&lang.ts":"_astro/ProjectList.astro_astro_type_script_index_0_lang.Dnw97iAg.js","/Users/pablovillalon/Documents/projects/vibecoding/src/components/EndorsementList.astro?astro&type=script&index=0&lang.ts":"_astro/EndorsementList.astro_astro_type_script_index_0_lang.DPyEMPCs.js","/Users/pablovillalon/Documents/projects/vibecoding/node_modules/@vercel/analytics/dist/astro/index.astro?astro&type=script&index=0&lang.ts":"_astro/index.astro_astro_type_script_index_0_lang.C06vs49o.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/Users/pablovillalon/Documents/projects/vibecoding/node_modules/@vercel/analytics/dist/astro/index.astro?astro&type=script&index=0&lang.ts","var f=\"@vercel/analytics\",l=\"1.6.1\",w=()=>{window.va||(window.va=function(...r){(window.vaq=window.vaq||[]).push(r)})};function d(){return typeof window<\"u\"}function u(){try{const e=\"production\"}catch{}return\"production\"}function v(e=\"auto\"){if(e===\"auto\"){window.vam=u();return}window.vam=e}function m(){return(d()?window.vam:u())||\"production\"}function c(){return m()===\"development\"}function b(e,r){if(!e||!r)return e;let n=e;try{const t=Object.entries(r);for(const[a,i]of t)if(!Array.isArray(i)){const o=s(i);o.test(n)&&(n=n.replace(o,`/[${a}]`))}for(const[a,i]of t)if(Array.isArray(i)){const o=s(i.join(\"/\"));o.test(n)&&(n=n.replace(o,`/[...${a}]`))}return n}catch{return e}}function s(e){return new RegExp(`/${h(e)}(?=[/?#]|$)`)}function h(e){return e.replace(/[.*+?^${}()|[\\]\\\\]/g,\"\\\\$&\")}function y(e){return e.scriptSrc?e.scriptSrc:c()?\"https://va.vercel-scripts.com/v1/script.debug.js\":e.basePath?`${e.basePath}/insights/script.js`:\"/_vercel/insights/script.js\"}function g(e={debug:!0}){var r;if(!d())return;v(e.mode),w(),e.beforeSend&&((r=window.va)==null||r.call(window,\"beforeSend\",e.beforeSend));const n=y(e);if(document.head.querySelector(`script[src*=\"${n}\"]`))return;const t=document.createElement(\"script\");t.src=n,t.defer=!0,t.dataset.sdkn=f+(e.framework?`/${e.framework}`:\"\"),t.dataset.sdkv=l,e.disableAutoTrack&&(t.dataset.disableAutoTrack=\"1\"),e.endpoint?t.dataset.endpoint=e.endpoint:e.basePath&&(t.dataset.endpoint=`${e.basePath}/insights`),e.dsn&&(t.dataset.dsn=e.dsn),t.onerror=()=>{const a=c()?\"Please check if any ad blockers are enabled and try again.\":\"Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.\";console.log(`[Vercel Web Analytics] Failed to load script from ${n}. ${a}`)},c()&&e.debug===!1&&(t.dataset.debug=\"false\"),document.head.appendChild(t)}function p({route:e,path:r}){var n;(n=window.va)==null||n.call(window,\"pageview\",{route:e,path:r})}function k(){try{return}catch{}}customElements.define(\"vercel-analytics\",class extends HTMLElement{constructor(){super();try{const r=JSON.parse(this.dataset.props??\"{}\"),n=JSON.parse(this.dataset.params??\"{}\");g({...r,disableAutoTrack:!0,framework:\"astro\",basePath:k(),beforeSend:window.webAnalyticsBeforeSend});const t=this.dataset.pathname;p({route:b(t??\"\",n),path:t})}catch(r){throw new Error(`Failed to parse WebAnalytics properties: ${r}`)}}});"]],"assets":["/_astro/edit.BLAdpISf.css","/favicon.svg","/og.png","/og.svg","/robots.txt","/_astro/EndorsementList.astro_astro_type_script_index_0_lang.DPyEMPCs.js","/_astro/Header.astro_astro_type_script_index_0_lang.BklkIAr-.js","/_astro/ProjectList.astro_astro_type_script_index_0_lang.Dnw97iAg.js","/_astro/SocialButtons.astro_astro_type_script_index_0_lang.isUyT57F.js","/_astro/_slug_.astro_astro_type_script_index_0_lang.BUKtbFF0.js","/_astro/_slug_.astro_astro_type_script_index_0_lang.BttDc-yk.js","/_astro/edit.astro_astro_type_script_index_0_lang.DpKlLjsS.js","/_astro/index.astro_astro_type_script_index_0_lang.mGV0A3Mw.js","/_astro/post-job.astro_astro_type_script_index_0_lang.CQOMfrTp.js","/_astro/profile.YTa3Rscr.js","/_astro/profileForm.DyINpRmd.js","/_astro/socialAuth.DTvQkhQ4.js","/_astro/submit.astro_astro_type_script_index_0_lang.CjEoHsoo.js","/_astro/supabase.CkrsE_sM.js","/images/logo.png","/images/logo_dark.png","/inspo/inspo.webp","/404.html","/edit/index.html","/llms.txt","/post-job/index.html","/sitemap.xml","/submit/index.html"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"serverIslandNameMap":[],"key":"Vp6HcUgMB9ph1kthHgdXjzHSqHgecmCHI4htmiaoMiY="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
