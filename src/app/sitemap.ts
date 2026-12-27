import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { getPublishedApps } from "@/server/apps";
import { EDITORIAL_ARTICLES, EDITORIAL_REVISED } from "@/domain/board/editorial";
import { ALL_DEVLOG_POSTS, DEVLOG_REVISED, DEVLOG_APP_FOLDERS } from "@/domain/devlog/index";

// Regenerate hourly so a newly published app appears without a redeploy.
export const revalidate = 3600;

const previousReview = "2026-12-21";
const labRelease = "2026-12-27";
const staticRoutes = [
  { path: "", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/apps", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/dev-log", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/ai-board", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/brand-story", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const apps = await getPublishedApps();

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route.path}`,
      ...(["", "/dev-log", "/ai-board", "/about", "/contact", "/privacy", "/apps"].includes(route.path)
        ? { lastModified: new Date(`${["/ai-board", "/contact", "/privacy"].includes(route.path) ? previousReview : labRelease}T00:00:00+09:00`) } : {}),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...apps.map((app) => ({
      url: `${siteUrl}/apps/${app.slug}`,
      ...(DEVLOG_APP_FOLDERS.some((folder) => folder.appSlug === app.slug)
        ? { lastModified: new Date(Math.max(Date.parse(`${app.slug === "mbtitarot" ? labRelease : previousReview}T00:00:00+09:00`), Date.parse(app.updated_at ?? app.published_at ?? "") || 0)) }
        : app.updated_at || app.published_at ? { lastModified: new Date(app.updated_at ?? app.published_at!) } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...EDITORIAL_ARTICLES.map((post) => ({
      url: `${siteUrl}/ai-board/${post.slug}`,
      lastModified: new Date(`${EDITORIAL_REVISED}T00:00:00+09:00`),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...ALL_DEVLOG_POSTS.map((post) => ({
      url: `${siteUrl}/dev-log/${post.appSlug}/${post.slug}`,
      lastModified: new Date(`${DEVLOG_REVISED}T00:00:00+09:00`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
