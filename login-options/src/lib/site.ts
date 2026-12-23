/** Folder the site is served from. Empty: it sits at the root of the domain. */
export const BASE = "";

/** Path of a public file or plain form action. */
export const asset = (path: string) => `${BASE}${path}`;

export const SITE_URL = "https://merit-group.vercel.app";

export const INDUSTRIES = [
  { slug: "technology", name: "Information Technology" },
  { slug: "professional", name: "Professional Services" },
  { slug: "agriculture", name: "Agriculture & Agritech" },
  { slug: "life-sciences", name: "Biomedical & Life Sciences" },
] as const;
