export const site = {
  url: "https://adarsh.triada.in",
  name: "Adarsh SR",
  title: "Adarsh SR | Security Consultant and Penetration Tester",
  description:
    "Adarsh SR is a security consultant in Bangalore, India. He tests web, API, mobile and Windows apps, found CVE-2026-158807, and founded the CTF team TRIADA.",
} as const;

export const absolute = (path: string) => new URL(path, site.url).href;

export const cve = {
  id: "CVE-2026-158807",
  advisory: "https://github.com/outline/outline/security/advisories/GHSA-c38r-4mp7-vj9v",
} as const;

export const shareImage = {
  url: "/adarsh-sr-security-consultant.png",
  width: 1200,
  height: 630,
  alt: "Adarsh SR, security consultant and penetration tester in Bangalore, beside a network drawn in dots",
} as const;
