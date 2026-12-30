import type { FindingDrawing } from "./dots/findings";
import type { SurfaceDrawing } from "./dots/surfaces";
import type { WorkDrawing } from "./dots/work";

export const links = {
  email: "adarshtriada@gmail.com",
  linkedin: "https://linkedin.com/in/adarsh-sr",
  github: "https://github.com/Adarsh-S-R",
  x: "https://x.com/adarsh_sr_",
  writing: "https://research.triada.in",
  writeups: "https://adarshsr.gitbook.io/writeups/",
  zetozoneLetter: "https://drive.google.com/file/d/18BUdgaRgePVXXdMCCdHOIO2MYO6L1AE3/view?usp=sharing",
  resume: "https://drive.google.com/file/d/1tyinHjWd2fVu3YAHVWgjmyLXGOvyHDNw/view?usp=sharing",
} as const;

export const navigation = [
  { label: "Findings", section: "findings" },
  { label: "Projects", section: "projects" },
  { label: "Contact", section: "contact" },
] as const;

export const heroScenes = [
  {
    title: "Attack path to domain control",
    text: "A standard user account can lead to control of an entire domain. KeylineAD maps these paths in Active Directory.",
    alt: "A network drawn in dots, with one path to the largest node in red",
  },
  {
    title: "Broken access control",
    text: "When an application does not verify ownership, a single account can reach every record.",
    alt: "A wall of records drawn in dots, one filled in and all the others outlined in red",
  },
  {
    title: "Incomplete authentication",
    text: "A login may request three identity checks and enforce only one of them.",
    alt: "Three gates in a row, the first solid and the other two only dotted, with a red line passing through all of them",
  },
] as const;

export const record = [
  { value: "380+", label: "findings reported" },
  { value: "22", label: "client engagements" },
] as const;

export type Role = { role: string; date: string; text: string; link?: { label: string; href: string } };

export const experience: readonly Role[] = [
  {
    role: "Security Consultant",
    date: "Sep 2026 to now",
    text: "Client assessments of applications, APIs and internal networks, from scoping to report and retest.",
  },
  {
    role: "Security Analyst Intern",
    date: "Feb to Jul 2026",
    text: "Hands-on testing and reporting for client engagements, which led to the full‑time role.",
  },
  {
    role: "Founder, TRIADA",
    date: "Apr 2024 to now",
    text: "Lead a CTF team ranked in the top 1% in India. Hosted TRIADA CTF 2025 and 2026, with combined prizes worth over Rs. 10 lakh.",
    link: { label: "triada.in", href: "https://triada.in" },
  },
  {
    role: "Core team, VULNCON",
    date: "May 2024 to now",
    text: "Design and web development for a national security conference with over 500 attendees.",
    link: { label: "vulncon.in", href: "https://vulncon.in" },
  },
];

export type Finding = { id: FindingDrawing; severity: string; area: string; title: string; text: string };

export const findings: readonly Finding[] = [
  {
    id: "loginBypass",
    severity: "Critical",
    area: "Web and API",
    title: "Authentication bypass",
    text: "A Protobuf login enforced only one of its three identity checks. Requests without the other two were still accepted.",
  },
  {
    id: "accountTakeover",
    severity: "Critical",
    area: "Mobile and API",
    title: "Account takeover",
    text: "The API validated a key pair without confirming its owner, so one customer’s token could modify another customer’s account.",
  },
  {
    id: "paymentRedirect",
    severity: "Critical",
    area: "Web",
    title: "Payment redirection",
    text: "Broken authorization was combined with a missing CSRF check. A proof of concept showed that vendor payments could be redirected.",
  },
  {
    id: "appToCloud",
    severity: "Critical",
    area: "Mobile and cloud",
    title: "Mobile app to cloud access",
    text: "An identity pool exposed in an Android build issued temporary cloud credentials with write access in production.",
  },
  {
    id: "domainControl",
    severity: "Critical",
    area: "Active Directory",
    title: "Excessive domain privileges",
    text: "A disabled account retained the GenericAll right over the entire domain.",
  },
  {
    id: "nonceReuse",
    severity: "High",
    area: "Cryptography",
    title: "Nonce reuse in biometric login",
    text: "A fixed AES-GCM IV was reused for every encryption, weakening the protection of stored credentials.",
  },
];

export type Project = {
  name: string;
  drawing: WorkDrawing;
  alt: string;
  text: string;
  stack: string;
  /** Empty while the repository is private. */
  links: readonly { label: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    name: "KeylineAD",
    drawing: "directory",
    alt: "A directory tree drawn in dots, with one red path climbing to the top",
    text: "Open-source Active Directory auditor in a single binary. It runs 197 checks on a live domain or offline data, maps attack paths to Tier 0 and shows what each fix would change before anyone touches production. Results export as PDF reports or BloodHound data.",
    stack: "Go, SQLite",
    links: [
      { label: "Visit site", href: "https://adarsh.triada.in/keylinead-web/" },
      { label: "View repo", href: "https://github.com/Adarsh-S-R/KeylineAD" },
    ],
  },
  {
    name: "TRIADA Threat",
    drawing: "globe",
    alt: "A turning globe drawn in dots, with red signals",
    text: "Live map of ransomware claims, exploited vulnerabilities and botnet servers.",
    stack: "Next.js, Three.js",
    links: [{ label: "View repo", href: "https://github.com/Team-Triada/triada-threat" }],
  },
  {
    name: "TRIADA News",
    drawing: "headlines",
    alt: "A moving list of headlines drawn in dots, some flagged in red",
    text: "Hourly security news from more than 30 sources, with exploited vulnerabilities flagged.",
    stack: "Next.js, GitHub Actions, Gemini",
    links: [{ label: "View repo", href: "https://github.com/Team-Triada/triada-news" }],
  },
  {
    name: "Proct",
    drawing: "quiz",
    alt: "A countdown clock beside four answers, one chosen, drawn in dots",
    text: "Online quiz platform with question order, timing and grading enforced on the server.",
    stack: "Next.js, Prisma, PostgreSQL",
    links: [],
  },
  {
    name: "TRIADA Labs",
    drawing: "flag",
    alt: "A red flag waving on a pole, drawn in dots",
    text: "CTF platform with team management, dynamic scoring and a live scoreboard.",
    stack: "React, Express, MariaDB",
    links: [],
  },
];

export type Expertise = {
  area: string;
  drawing: SurfaceDrawing;
  alt: string;
  text: string;
  tools: string;
};

export const expertise: readonly Expertise[] = [
  {
    area: "Web and API",
    drawing: "web",
    alt: "A browser window",
    text: "Broken access control, login and OAuth flaws, business logic abuse and injection.",
    tools: "Burp Suite, ffuf, sqlmap",
  },
  {
    area: "Mobile",
    drawing: "mobile",
    alt: "A phone",
    text: "Android and iOS apps, from stored data and biometric login to the APIs behind them.",
    tools: "Frida, Objection, MobSF",
  },
  {
    area: "Network and AD",
    drawing: "network",
    alt: "A hub connected to six hosts",
    text: "Attack paths to domain control through Kerberos, delegation, excessive rights and SMB relay.",
    tools: "Nmap, Nessus, BloodHound, KeylineAD",
  },
  {
    area: "Windows thick client",
    drawing: "desktop",
    alt: "A desktop computer",
    text: "Reverse engineering of desktop software, covering local services, file permissions and licence checks.",
    tools: "Ghidra",
  },
  {
    area: "Development",
    drawing: "code",
    alt: "A terminal",
    text: "Security tools and platforms of my own, including KeylineAD, TRIADA Threat and a CTF platform.",
    tools: "Go, Python, TypeScript",
  },
];

export const topOnePercent = ["CTFtime India, with TRIADA", "TryHackMe"] as const;

export const placings = [
  { rank: "2nd", event: "Threat Hunting Village CTF", place: "Seasides Goa, 2025" },
  { rank: "3rd", event: "Seasides Offline CTF", place: "2026" },
  { rank: "3rd", event: "B5CTF", place: "BSides Bangalore" },
  { rank: "5th", event: "bi0s CTF", place: "" },
] as const;

export const credentials = [
  { name: "Certified API Security Analyst", issuer: "APIsec University" },
  { name: "Exposure Management Expert", issuer: "XM Cyber" },
  { name: "BCA, Cybersecurity and Digital Forensics", issuer: "Yenepoya University, 2023 to 2026" },
] as const;
