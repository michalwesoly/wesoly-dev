// Site-wide settings. Edit these values to change links shown across the site.
// Leave a value empty ("") to hide that link everywhere.

export const SITE = {
  name: "Michał Wesoły",
  url: "https://wesoly.dev",
  description:
    "Security engineer in incident response. Writing about detection, incident response and the security of AI systems.",
  location: "Poznań, Poland",
  email: "michal@wesoly.dev",
  github: "https://github.com/michalwesoly",
  linkedin: "https://www.linkedin.com/in/michalwesoly",
  // Optional PGP block on the contact page. Leave fingerprint empty to hide it.
  pgp: {
    fingerprint: "",
    keyUrl: "", // e.g. "/pgp.asc" (put the file in public/)
  },
};

// Main menu. "num" is the small mono number shown before each label.
export const NAV = [
  { num: "01", href: "/blog/", label: "Writing" },
  { num: "02", href: "/projects/", label: "Projects" },
  { num: "03", href: "/contact/", label: "Contact" },
];

/** Strip "https://" and "www." for display, e.g. "github.com/name". */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}
