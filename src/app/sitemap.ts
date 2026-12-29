import type { MetadataRoute } from "next";
import { fetchEpisodes } from "@/lib/rss";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 21600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const episodes = await fetchEpisodes();
  const newest = episodes[0] ? new Date(episodes[0].pubDate) : undefined;

  const entry = (path: string, priority: number, lastModified?: Date) =>
    ["en", "de"].map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified,
      priority,
      alternates: {
        languages: { en: `${SITE_URL}/en${path}`, de: `${SITE_URL}/de${path}` },
      },
    }));

  return [
    ...entry("", 1, newest),
    ...entry("/podcast", 0.9, newest),
    ...entry("/keynote", 0.9),
    ...entry("/booking", 0.6),
    ...entry("/imprint", 0.1),
    ...episodes.filter((ep) => ep.slug).flatMap((ep) => entry(`/podcast/${ep.slug}`, 0.7, new Date(ep.pubDate))),
  ];
}
