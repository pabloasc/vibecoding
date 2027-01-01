/** Site-wide SEO helpers */

export const SITE = 'https://vibecoding.work';

/**
 * One-line meta description: collapses whitespace and cuts at a word boundary,
 * so search snippets never end mid-word. Google shows ~155 characters.
 */
export function snippet(text: string | null | undefined, max = 155) {
  const clean = (text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–—-]+$/, '')}…`;
}

/** Only http(s) URLs are valid in schema.org `url` / `sameAs` */
export function isWebUrl(u: string | null | undefined): u is string {
  return !!u && /^https?:\/\//i.test(u);
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}
