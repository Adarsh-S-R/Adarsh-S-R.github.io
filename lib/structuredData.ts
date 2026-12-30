import { credentials, expertise, links, placings, projects, topOnePercent } from "./content";
import { eventPhotos, photoUrl, portrait, type Photo } from "./photos";
import { absolute, cve, site } from "./site";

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
  memberOf: { "@type": "Organization", name: "VULNCON", url: "https://vulncon.in" },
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
  subjectOf: { "@type": "CreativeWork", name: cve.id, url: cve.record, sameAs: cve.nvd },
  sameAs: [links.linkedin, links.github, links.x],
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
      inLanguage: "en",
      isPartOf: { "@id": id("website") },
      primaryImageOfPage: { "@id": `${absolute(photoUrl(portrait))}#image` },
      mainEntity: { "@id": id("person") },
    },
    person,
    triada,
    ...projects.map(({ name, text, links: [main, ...others] }) => ({
      "@type": "CreativeWork",
      name,
      description: text,
      ...(main && { url: main.href }),
      ...(others.length > 0 && { sameAs: others.map(({ href }) => href) }),
      author: { "@id": id("person") },
    })),
  ],
};

export const galleryGraph = {
  "@context": "https://schema.org",
  "@graph": [
    website,
    person,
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
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: home },
        { "@type": "ListItem", position: 2, name: "Photos", item: absolute("/gallery/") },
      ],
    },
  ],
};
