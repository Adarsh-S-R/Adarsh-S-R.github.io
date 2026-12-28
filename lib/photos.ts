export type Photo = {
  /** File name in /public/images, without size or extension. */
  file: string;
  width: number;
  height: number;
  /** Widths available as WebP. */
  widths: readonly number[];
  alt: string;
  caption: string;
};

export const portrait: Photo = {
  file: "adarsh-sr",
  width: 842,
  height: 841,
  widths: [184, 368, 640, 842],
  alt: "Portrait of Adarsh SR, security consultant and founder of TRIADA, in glasses and a black VULNCON T-shirt",
  caption: "Adarsh SR, security consultant in Bangalore",
};

export const eventPhotos: readonly Photo[] = [
  {
    file: "adarsh-sr-triada-ctf-2026-team",
    width: 1600,
    height: 674,
    widths: [640, 1600],
    alt: "Adarsh SR with the TRIADA team in front of the TRIADA CTF 2026 screen",
    caption: "With the TRIADA team at TRIADA CTF 2026",
  },
  {
    file: "adarsh-sr-threat-hunting-village-ctf-seasides-goa",
    width: 1565,
    height: 816,
    widths: [640, 1565],
    alt: "Adarsh SR receiving the 1st runner up prize at the Threat Hunting Village CTF, Seasides Goa",
    caption: "1st runner up, Threat Hunting Village CTF, Seasides Goa, 2025",
  },
  {
    file: "adarsh-sr-vulncon-2025",
    width: 1108,
    height: 556,
    widths: [640, 1108],
    alt: "Adarsh SR with the organising team on stage at VULNCON 2025",
    caption: "With the organising team at VULNCON 2025",
  },
  {
    file: "adarsh-sr-vulncon-2024",
    width: 1061,
    height: 707,
    widths: [640, 1061],
    alt: "Adarsh SR with the organising team at VULNCON 2024",
    caption: "With the organising team at VULNCON 2024",
  },
  {
    file: "adarsh-sr-malware-analysis-training",
    width: 1108,
    height: 622,
    widths: [640, 1108],
    alt: "Adarsh SR with the group at a malware analysis and reverse engineering training session",
    caption: "Malware analysis and reverse engineering training",
  },
  {
    file: "adarsh-sr-ctfx-cloudsek",
    width: 675,
    height: 707,
    widths: [640, 675],
    alt: "Adarsh SR at CTFx with CloudSEK",
    caption: "At CTFx with CloudSEK",
  },
];

export const photoUrl = ({ file }: Photo) => `/images/${file}.jpg`;

export const photoSources = ({ file, widths }: Photo) =>
  widths.map((width) => `/images/${file}-${width}.webp ${width}w`).join(", ");
