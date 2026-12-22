import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/legacy",
    "/leadership",
    "/projects",
    "/projects/ongoing",
    "/projects/completed",
    "/projects/upcoming",
    "/residential",
    "/commercial",
    "/awards",
    "/careers",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route.startsWith("/projects") ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/projects" ? 0.9 : 0.75,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: project.status === "ongoing" ? "weekly" : "monthly",
    priority: project.status === "ongoing" ? 0.85 : 0.65,
  }));

  return [...staticEntries, ...projectEntries];
}
