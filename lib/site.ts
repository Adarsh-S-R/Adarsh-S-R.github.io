export const site = {
  url: "https://adarsh.triada.in",
  /** Change this when the content changes. Search engines ignore dates that move on every build. */
  updated: "2026-12-30",
  name: "Adarsh SR",
  title: "Adarsh SR | Security Consultant and Penetration Tester",
  description:
    "Adarsh SR is a security consultant and penetration tester in Bangalore, India. He reported CVE-2026-158807 and founded the CTF team TRIADA.",
} as const;

export const absolute = (path: string) => new URL(path, site.url).href;

export const cve = {
  id: "CVE-2026-158807",
  page: "/research/cve-2026-158807/",
  /** Day the page went up, for its structured data. */
  written: "2026-12-30",
  record: "https://www.cve.org/CVERecord?id=CVE-2026-158807",
  nvd: "https://nvd.nist.gov/vuln/detail/CVE-2026-158807",
  advisory: "https://github.com/outline/outline/security/advisories/GHSA-c38r-4mp7-vj9v",
  patch: "https://github.com/outline/outline/commit/c6a0a20736f645f43ca998a3a2925c4f8818ec95",
  release: "https://github.com/outline/outline/releases/tag/v1.14.0",
  vulncheck:
    "https://www.vulncheck.com/advisories/outline-before-1.14.0-denial-of-service-via-quadratic-url-removal-in-documents-search",
} as const;

export const shareImage = {
  url: "/adarsh-sr-security-consultant.png",
  width: 1200,
  height: 630,
  alt: "Adarsh SR, security consultant and penetration tester, beside a grid of dots with one in red",
} as const;
