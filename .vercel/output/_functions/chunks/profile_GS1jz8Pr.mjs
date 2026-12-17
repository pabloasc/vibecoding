const PROJECTS_SELECT = "*,project_upvotes(user_id,voter:jobs!project_upvotes_voter_profile_id_fkey(id,name,title))";
const STRENGTHS = [
  { label: "Ships fast", emoji: "🚀" },
  { label: "Clean code", emoji: "✨" },
  { label: "Great communicator", emoji: "💬" },
  { label: "Curious learner", emoji: "🧠" },
  { label: "Creative problem solver", emoji: "🧩" },
  { label: "AI-tools pro", emoji: "🤖" },
  { label: "Team player", emoji: "🤝" },
  { label: "Takes feedback well", emoji: "🌱" }
];
function strengthEmoji(label) {
  return STRENGTHS.find((s) => s.label === label)?.emoji ?? "⭐";
}
const ENDORSEMENTS_SELECT = "*,mentor:jobs!endorsements_mentor_profile_id_fkey(id,name,title,image_url)";
function endorsementCount(p) {
  return p.endorsements?.[0]?.count ?? 0;
}
const LOOKING_FOR = {
  INTERN: { label: "Internship", emoji: "🎓" },
  CONTRACTOR: { label: "Freelance work", emoji: "⚡" },
  TEMPORARY: { label: "Short project", emoji: "🛠️" },
  PART_TIME: { label: "Part-time role", emoji: "🌗" },
  FULL_TIME: { label: "Full-time role", emoji: "🚀" },
  // No longer offered — kept so older profiles still display
  MENTOR: { label: "Mentor", emoji: "🧑‍🏫", legacy: true, role: true },
  MENTORSHIP: { label: "Mentorship", emoji: "🧭", legacy: true }
};
function lookingFor(type) {
  return LOOKING_FOR[type ?? "FULL_TIME"] ?? LOOKING_FOR.FULL_TIME;
}
function lookingForText(type) {
  const want = lookingFor(type);
  return want.role ? want.label : `Looking for: ${want.label}`;
}
function connectLabel(link, name) {
  let host = "";
  try {
    host = new URL(link).hostname.replace(/^www\./, "");
  } catch {
  }
  if (host.endsWith("linkedin.com")) return "Connect on LinkedIn";
  if (host === "github.com") return "Follow on GitHub";
  return `Visit ${name}'s profile`;
}
function locationLabel(p) {
  const locs = (p.locations ?? []).filter((l) => p.is_remote !== true || l !== "Worldwide");
  if (locs.length === 0) return null;
  return locs.length > 2 ? `${locs[0]}, ${locs[1]} +${locs.length - 2}` : locs.join(", ");
}
const LEGACY_SEPARATOR = /\s[·|—–-]\s/;
function profileName(p) {
  return p.name?.trim() || p.title.split(LEGACY_SEPARATOR)[0].trim();
}
function profileHeadline(p) {
  if (p.name?.trim()) return p.title;
  const parts = p.title.split(LEGACY_SEPARATOR);
  return parts.length > 1 ? parts.slice(1).join(" · ").trim() : "";
}
function initials(name) {
  const words = name.split(/\s+/).filter(Boolean);
  return ((words[0]?.[0] ?? "?") + (words[1]?.[0] ?? "")).toUpperCase();
}
function isNew(iso, hours = 72) {
  return Date.now() - new Date(iso).getTime() < hours * 60 * 60 * 1e3;
}
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

export { ENDORSEMENTS_SELECT as E, LOOKING_FOR as L, PROJECTS_SELECT as P, STRENGTHS as S, profileName as a, lookingFor as b, connectLabel as c, isNew as d, locationLabel as e, formatDate as f, endorsementCount as g, initials as i, lookingForText as l, profileHeadline as p, strengthEmoji as s };
