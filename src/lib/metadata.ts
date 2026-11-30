import type { Metadata } from "next";

import siteConfig from "@/content/site-config.json";

const OG_IMAGE_URL = "/opengraph-image";

export const TITLE_SUFFIX = ` | ${siteConfig.siteName}`;

export function fullTitle(title: string): string {
  return `${title}${TITLE_SUFFIX}`;
}

/** Title (with the brand suffix once), description, canonical URL and matching social tags. */
export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: `/${string}`;
}): Metadata {
  const pageTitle = fullTitle(title);
  const url = path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: siteConfig.siteName,
      type: "website",
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: siteConfig.siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}
