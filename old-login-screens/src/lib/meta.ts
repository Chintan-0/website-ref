import type { Metadata } from "next";
import { BASE, SITE_URL } from "./site";

export function pageMeta(title: string, description: string, route: string): Metadata {
  const image = `${SITE_URL}${BASE}/assets/img/share.jpg`;
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "Merit Group Inc.",
      title,
      description,
      url: `${SITE_URL}${BASE}${route}`,
      images: [{ url: image, width: 1200, height: 630, alt: "Merit Group Inc., Excellence Across Industries" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
