import type { MetadataRoute } from "next";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://openbyte-np.org/about/", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://openbyte-np.org/partners/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://openbyte-np.org/projects/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://openbyte-np.org/events/", changeFrequency: "weekly", priority: 0.8 },
    { url: "https://openbyte-np.org/devices/", changeFrequency: "weekly", priority: 0.8 },
    { url: "https://openbyte-np.org/impact/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://openbyte-np.org/play/", changeFrequency: "daily", priority: 0.8 },
    { url: "https://openbyte-np.org/hackathon/", changeFrequency: "weekly", priority: 0.9 },
    { url: "https://openbyte-np.org/donate/", changeFrequency: "weekly", priority: 0.9 },
    {
      url: "https://openbyte-np.org/classes/",
      lastModified: new Date("2026-11-20"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://openbyte-np.org/",
      lastModified: new Date("2026-12-26"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://openbyte-np.org/privacy/",
      lastModified: new Date("2026-10-26"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
