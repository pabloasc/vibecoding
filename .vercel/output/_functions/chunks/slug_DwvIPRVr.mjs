function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-").substring(0, 60).replace(/-+$/, "");
}
function profileSlug(p) {
  return `${slugify(`${p.name ?? ""} ${p.title}`)}-${p.id.slice(0, 8)}`;
}

export { profileSlug as p, slugify as s };
