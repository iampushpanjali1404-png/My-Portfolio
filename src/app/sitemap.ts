import type { MetadataRoute } from "next";

const BASE = "https://pushpanjali-kumari.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${BASE}/images/seminar-portrait.webp`,
        `${BASE}/images/hero-jnu.webp`,
        `${BASE}/images/study-portrait.webp`,
        `${BASE}/images/tigaon-college.webp`,
        `${BASE}/images/jnu-felicitation.webp`,
        `${BASE}/images/hpsc-selection.webp`,
        `${BASE}/images/rpsc-interview.webp`,
        `${BASE}/images/campus-steps.webp`,
      ],
    },
  ];
}
