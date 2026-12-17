import { s as slugify } from './slug_DwvIPRVr.mjs';

const JOB_TYPES = {
  FULL_TIME: { label: "Full-time job", emoji: "🚀" },
  PART_TIME: { label: "Part-time job", emoji: "🌗" },
  CONTRACTOR: { label: "Freelance work", emoji: "⚡" },
  TEMPORARY: { label: "Short assignment", emoji: "🛠️" },
  INTERN: { label: "Internship", emoji: "🎓" }
};
function jobType(type) {
  return JOB_TYPES[type ?? "FULL_TIME"] ?? JOB_TYPES.FULL_TIME;
}
function jobPostSlug(j) {
  return `${slugify(`${j.title} ${j.name}`)}-${j.id.slice(0, 8)}`;
}
function jobPostUrl(j) {
  return `https://vibecoding.work/jobs/${jobPostSlug(j)}/`;
}
function today() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function isExpired(j) {
  return !!j.valid_through && j.valid_through < today();
}
const CURRENCY_SYMBOL = { USD: "$", EUR: "€", GBP: "£", CAD: "C$", AUD: "A$" };
const PERIOD_SUFFIX = { YEAR: "/yr", MONTH: "/mo", WEEK: "/wk", DAY: "/day", HOUR: "/hr" };
function compact(n) {
  return n >= 1e3 ? `${Math.round(n / 100) / 10}k`.replace(".0k", "k") : String(n);
}
function formatSalary(j) {
  if (j.salary_min == null && j.salary_max == null) return null;
  const sym = CURRENCY_SYMBOL[j.salary_currency ?? "USD"] ?? `${j.salary_currency} `;
  const suffix = PERIOD_SUFFIX[j.salary_period ?? "YEAR"] ?? "";
  const parts = [j.salary_min, j.salary_max].filter((v) => v != null).map(compact);
  const range = parts.length === 2 && parts[0] !== parts[1] ? `${parts[0]}–${parts[1]}` : parts[0];
  return `${sym}${range}${suffix}`;
}
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function jobPostingSchema(j) {
  const url = jobPostUrl(j);
  const locations = (j.locations ?? []).filter(Boolean);
  const hasSalary = j.salary_min != null || j.salary_max != null;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "@id": url,
    url,
    title: j.title,
    // Google accepts basic HTML here; keep the poster's line breaks
    description: escapeHtml(j.description).replace(/\n/g, "<br>"),
    datePosted: j.created_at.slice(0, 10),
    ...j.valid_through ? { validThrough: `${j.valid_through}T23:59:59Z` } : {},
    employmentType: j.employment_type ?? "FULL_TIME",
    identifier: { "@type": "PropertyValue", name: j.name, value: j.id },
    hiringOrganization: {
      "@type": "Organization",
      name: j.name,
      ...j.image_url ? { logo: j.image_url } : {}
    },
    directApply: false,
    occupationalCategory: "15-1252.00 Software Developers",
    experienceRequirements: {
      "@type": "OccupationalExperienceRequirements",
      monthsOfExperience: 0
    },
    ...j.is_remote === true ? {
      jobLocationType: "TELECOMMUTE",
      ...locations.length > 0 ? { applicantLocationRequirements: locations.map((name) => ({ "@type": "Country", name })) } : {}
    } : locations.length > 0 ? {
      // On-site locations are entered as "City, Country"
      jobLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          ...locations.length > 1 ? { addressLocality: locations[0] } : {},
          addressCountry: locations[locations.length - 1]
        }
      }
    } : {},
    ...hasSalary ? {
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: j.salary_currency ?? "USD",
        value: {
          "@type": "QuantitativeValue",
          ...j.salary_min != null ? { minValue: j.salary_min } : {},
          ...j.salary_max != null ? { maxValue: j.salary_max } : {},
          unitText: j.salary_period ?? "YEAR"
        }
      }
    } : {}
  };
}
async function fetchActiveJobs(supabaseUrl, anonKey, opts = {}) {
  return [];
}

export { JOB_TYPES as J, jobType as a, jobPostUrl as b, jobPostingSchema as c, fetchActiveJobs as d, formatSalary as f, isExpired as i, jobPostSlug as j };
