import { credentials, expertise, links, placings, projects, topOnePercent } from "./content";
import { eventPhotos, photoUrl, portrait, type Photo } from "./photos";
import { absolute, cve, shareImage, site } from "./site";

const home = absolute("/");
const id = (name: string) => `${home}#${name}`;

const imageObject = (photo: Photo) => ({
  "@type": "ImageObject",
  "@id": `${absolute(photoUrl(photo))}#image`,
  url: absolute(photoUrl(photo)),
  contentUrl: absolute(photoUrl(photo)),
  width: photo.width,
  height: photo.height,
  ...(photo.caption && { caption: photo.caption }),
  description: photo.alt,
});

const person = {
  "@type": "Person",
  "@id": id("person"),
  name: site.name,
  alternateName: ["Adarsh S R", "Adarsh"],
  givenName: "Adarsh",
  url: home,
  image: { ...imageObject(portrait), representativeOfPage: true },
  email: `mailto:${links.email}`,
  jobTitle: "Security Consultant",
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressRegion: "Karnataka", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Offenlix Labs" },
  memberOf: [{ "@id": id("triada") }, { "@type": "Organization", name: "VULNCON", url: "https://vulncon.in" }],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Yenepoya University" },
  hasCredential: credentials.slice(0, 2).map(({ name, issuer }) => ({
    "@type": "EducationalOccupationalCredential",
    name,
    credentialCategory: "certification",
    recognizedBy: { "@type": "Organization", name: issuer },
  })),
  award: [
    ...topOnePercent.map((where) => `Top 1%, ${where}`),
    ...placings.map(({ rank, event, place }) => [rank, event, place].filter(Boolean).join(", ")),
  ],
  knowsAbout: [
    "Penetration testing",
    "Application security",
    "Vulnerability research",
    "Active Directory security",
    ...expertise.slice(0, 4).map(({ area }) => `${area} security testing`),
  ],
  subjectOf: { "@id": `${absolute(cve.page)}#article` },
  sameAs: [links.linkedin, links.github, links.x, links.writeups],
};

const triada = {
  "@type": "Organization",
  "@id": id("triada"),
  name: "TRIADA",
  description: "CTF team and organiser of a national CTF in India",
  url: "https://triada.in",
  foundingDate: "2024-04",
  founder: { "@id": id("person") },
  sameAs: ["https://ctftime.org/team/303057", "https://github.com/Team-Triada"],
};

const website = {
  "@type": "WebSite",
  "@id": id("website"),
  url: home,
  name: site.name,
  alternateName: "Adarsh SR portfolio",
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": id("person") },
};

const crumbs = (name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: site.name, item: home },
    { "@type": "ListItem", position: 2, name, item: absolute(path) },
  ],
});

export const cvePage = {
  title: `${cve.id}: Unauthenticated Denial of Service in Outline`,
  description: `How ${cve.id} let anyone with a public share link stall an Outline server through search, which versions are affected and how it was fixed. By Adarsh SR.`,
};

const article = {
  "@type": "TechArticle",
  "@id": `${absolute(cve.page)}#article`,
  url: absolute(cve.page),
  mainEntityOfPage: absolute(cve.page),
  headline: cvePage.title,
  description: cvePage.description,
  image: absolute(shareImage.url),
  datePublished: cve.written,
  dateModified: cve.written,
  inLanguage: "en",
  author: { "@type": "Person", "@id": id("person"), name: site.name, url: home },
  about: { "@type": "Thing", name: cve.id, sameAs: [cve.record, cve.nvd] },
  citation: [cve.advisory, cve.vulncheck],
};

export const cveGraph = {
  "@context": "https://schema.org",
  "@graph": [website, person, triada, article, crumbs(cve.id, cve.page)],
};

export const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    website,
    {
      "@type": "ProfilePage",
      "@id": id("page"),
      url: home,
      name: site.title,
      description: site.description,
      dateModified: site.updated,
      inLanguage: "en",
      isPartOf: { "@id": id("website") },
      primaryImageOfPage: { "@id": `${absolute(photoUrl(portrait))}#image` },
      mainEntity: { "@id": id("person") },
    },
    person,
    triada,
    article,
    ...projects.map(({ name, text, links: projectLinks }) => {
      const repository = projectLinks.find(({ href }) => href.startsWith("https://github.com/"))?.href;
      return {
        "@type": repository ? "SoftwareSourceCode" : "CreativeWork",
        name,
        description: text,
        ...(projectLinks[0] && { url: projectLinks[0].href }),
        ...(repository && { codeRepository: repository }),
        author: { "@id": id("person") },
      };
    }),
  ],
};

export const galleryGraph = {
  "@context": "https://schema.org",
  "@graph": [
    website,
    person,
    triada,
    {
      "@type": "ImageGallery",
      "@id": `${absolute("/gallery/")}#page`,
      url: absolute("/gallery/"),
      name: "Photos of Adarsh SR",
      isPartOf: { "@id": id("website") },
      about: { "@id": id("person") },
      primaryImageOfPage: { "@id": `${absolute(photoUrl(portrait))}#image` },
      image: [portrait, ...eventPhotos].map(imageObject),
    },
    crumbs("Photos", "/gallery/"),
  ],
};
