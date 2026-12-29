import type { FindingDrawing } from "./dots/findings";
import type { SurfaceDrawing } from "./dots/surfaces";
import type { WorkDrawing } from "./dots/work";

export const links = {
  email: "adarshtriada@gmail.com",
  linkedin: "https://linkedin.com/in/adarsh-sr",
  github: "https://github.com/Adarsh-S-R",
  x: "https://x.com/adarsh_sr_",
  writing: "https://research.triada.in",
  resume: "https://drive.google.com/file/d/1BI2RREeq4Jsf9JGOp1NExh6F5hIzq6j3/view?usp=sharing",
} as const;

export const navigation = [
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/#research" },
  { label: "Projects", href: "/#projects" },
] as const;

export const heroScenes = [
  {
    title: "Three weak links, full control",
    text: "One ordinary account is often enough to reach the whole domain. KeylineAD looks for paths like this one.",
    alt: "A network drawn in dots, with one path to the largest node in red",
  },
  {
    title: "One key, every record",
    text: "You should only open your own record. When the server skips one check, your key opens the rest.",
    alt: "A wall of records drawn in dots, one filled in and all the others outlined in red",
  },
  {
    title: "Three gates, one lock",
    text: "A login can ask for three things and check only one. The other two gates are just drawings.",
    alt: "Three gates in a row, the first solid and the other two only dotted, with a red line passing through all of them",
  },
] as const;

export const experience = [
  {
    role: "Security Consultant",
    date: "Aug 2026 to now",
    text: "I run client assessments from scoping to retest, and write the reports.",
  },
  {
    role: "Security Analyst Intern",
    date: "Feb to Jul 2026",
    text: "Six months of hands-on client testing, which led to the full-time role.",
  },
  {
    role: "Core team, VULNCON",
    date: "May 2024 to now",
    text: "Design and web work for a national security conference.",
  },
  {
    role: "Founder, TRIADA",
    date: "Apr 2024 to now",
    text: "I built and lead a top 1% CTF team in India, and we run a national CTF.",
  },
] as const;

export type Finding = { id: FindingDrawing; severity: string; area: string; title: string; text: string };

export const findings: readonly Finding[] = [
  {
    id: "loginBypass",
    severity: "Critical",
    area: "Web and API",
    title: "Binary login bypass",
    text: "I decoded a Protobuf login by hand and removed two of its three identity checks. The server accepted it anyway.",
  },
  {
    id: "accountTakeover",
    severity: "Critical",
    area: "Mobile and API",
    title: "Account takeover",
    text: "The API confirmed that a key pair was valid, but not who it belonged to. One customer’s token could rewrite another’s account.",
  },
  {
    id: "paymentRedirect",
    severity: "Critical",
    area: "Web",
    title: "Payment redirection",
    text: "Broken authorization and a missing CSRF check, chained into a proof of concept that redirects vendor payments.",
  },
  {
    id: "appToCloud",
    severity: "Critical",
    area: "Mobile and cloud",
    title: "App to cloud access",
    text: "An identity pool inside an Android build gave temporary cloud credentials, with write access in production.",
  },
  {
    id: "domainControl",
    severity: "Critical",
    area: "Active Directory",
    title: "Dormant domain control",
    text: "The account was disabled, but its GenericAll right over the whole domain was still active.",
  },
  {
    id: "nonceReuse",
    severity: "High",
    area: "Cryptography",
    title: "Nonce reuse in biometrics",
    text: "Every encryption reused one fixed AES-GCM IV, which weakened the protection around stored credentials.",
  },
];

export type Project = {
  name: string;
  drawing: WorkDrawing;
  alt: string;
  text: string;
  stack: string;
  link: { label: string; href: string };
};

export const projects: readonly Project[] = [
  {
    name: "KeylineAD",
    drawing: "directory",
    alt: "A directory tree drawn in dots, with one red path climbing to the top",
    text: "Open-source Active Directory auditor. 197 checks, attack paths to full domain control, and reports, all in one Go binary.",
    stack: "Go, SQLite",
    link: { label: "Visit site", href: "https://adarsh.triada.in/keylinead-web" },
  },
  {
    name: "TRIADA Threat",
    drawing: "globe",
    alt: "A turning globe drawn in dots, with red signals",
    text: "A live globe of ransomware claims, exploited vulnerabilities and botnet servers.",
    stack: "Next.js, Three.js",
    link: { label: "View repo", href: "https://github.com/Team-Triada/triada-threat" },
  },
  {
    name: "TRIADA News",
    drawing: "headlines",
    alt: "A moving list of headlines drawn in dots, some flagged in red",
    text: "Security headlines from over 30 sources every hour, with exploited bugs flagged.",
    stack: "Next.js, GitHub Actions, Gemini",
    link: { label: "View repo", href: "https://github.com/Team-Triada/triada-news" },
  },
  {
    name: "Proct",
    drawing: "quiz",
    alt: "A countdown clock beside four answers, one chosen, drawn in dots",
    text: "Online quizzes with order, timing and grading enforced on the server.",
    stack: "Next.js, Prisma, PostgreSQL",
    link: { label: "View repo", href: "https://github.com/Team-Triada/proct" },
  },
  {
    name: "TRIADA Labs",
    drawing: "flag",
    alt: "A red flag waving on a pole, drawn in dots",
    text: "A full CTF platform with teams, dynamic scoring and a live scoreboard.",
    stack: "React, Express, MariaDB",
    link: { label: "View repo", href: "https://github.com/Team-Triada/triada-labs" },
  },
];

export type Skill = { area: string; drawing: SurfaceDrawing; alt: string; tools: readonly string[] };

export const skills: readonly Skill[] = [
  {
    area: "Web and API",
    drawing: "web",
    alt: "A browser window",
    tools: ["Burp Suite", "Postman", "sqlmap", "ffuf"],
  },
  {
    area: "Mobile",
    drawing: "mobile",
    alt: "A phone",
    tools: ["Frida", "Objection", "MobSF", "jadx", "apktool"],
  },
  {
    area: "Windows thick client",
    drawing: "desktop",
    alt: "A desktop computer",
    tools: ["Ghidra", "Wireshark", "Burp Suite"],
  },
  {
    area: "Network and Active Directory",
    drawing: "network",
    alt: "A hub connected to six hosts",
    tools: ["Nmap", "Metasploit", "KeylineAD"],
  },
  {
    area: "Building",
    drawing: "code",
    alt: "A terminal",
    tools: ["Go", "TypeScript", "Python", "Next.js", "Docker"],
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
  { name: "Certified API Security Analyst (CASA)", issuer: "APIsec University" },
  { name: "Exposure Management Expert", issuer: "XM Cyber" },
  { name: "BCA, Cybersecurity and Digital Forensics", issuer: "Yenepoya University, 2023 to 2026" },
] as const;
