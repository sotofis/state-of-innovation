import { getTranslations, setRequestLocale } from "next-intl/server";
import PodcastBrowser from "@/components/PodcastBrowser";
import { fetchEpisodes } from "@/lib/rss";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 21600;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "podcast" });
  return pageMetadata({
    locale,
    path: "/podcast",
    title: t("metaTitle"),
    absoluteTitle: true,
    description: t("metaDescription"),
  });
}

export default async function PodcastPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Rendered on the server so crawlers see every episode; only the fields the cards need are sent.
  const episodes = (await fetchEpisodes()).map(
    ({ guid, slug, title, image, pubDate, duration, episodeNumber, guests }) => ({
      guid, slug, title, image, pubDate, duration, episodeNumber, guests,
    })
  );

  return <PodcastBrowser locale={locale} episodes={episodes} />;
}
