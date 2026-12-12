import type { MetadataRoute } from "next";
import { getActivities, getExperiences, getProjects } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const detailPaths = [
    ...getProjects().map((project) => `/projects/${project.slug}`),
    ...getExperiences().map((experience) => `/experience/${experience.slug}`),
    ...getActivities().map((activity) => `/activities/${activity.slug}`),
  ];

  return [
    { url: SITE_URL, priority: 1 },
    ...detailPaths.map((path) => ({ url: `${SITE_URL}${path}`, priority: 0.7 })),
  ];
}
