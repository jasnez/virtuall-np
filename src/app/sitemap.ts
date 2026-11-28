import type { MetadataRoute } from "next";

import siteConfig from "@/content/site-config.json";

const changeFrequency = "monthly" as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  return [
    { url: base, changeFrequency, priority: 1.0 },
    { url: `${base}/services`, changeFrequency, priority: 0.9 },
    { url: `${base}/packages`, changeFrequency, priority: 0.8 },
    { url: `${base}/how-we-work`, changeFrequency, priority: 0.8 },
    { url: `${base}/contact`, changeFrequency, priority: 0.7 },
    { url: `${base}/privacy-policy`, changeFrequency, priority: 0.3 },
  ];
}
