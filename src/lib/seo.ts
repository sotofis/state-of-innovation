import type { Metadata } from "next";

export const SITE_URL = "https://www.state-of-innovation.com";
export const SITE_NAME = "The State of Innovation";
export const SPOTIFY_URL = "https://open.spotify.com/show/6BbCPeyiw0gRV7Y0F0K9HI";
export const RSS_FEED_URL = "https://anchor.fm/s/f1c4583c/podcast/rss";
export const MARTIN_LINKEDIN = "https://www.linkedin.com/in/outcomedriveninnovation/";

const ORG_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#martin-pattera`;
export const PODCAST_ID = `${SITE_URL}/#podcast`;

/** Canonical, hreflang and Open Graph for one page; `path` is without the locale, e.g. "/podcast". */
export function pageMetadata({
  locale,
  path,
  title,
  absoluteTitle,
  description,
  image = "/martin-pattera.jpg",
  type = "website",
}: {
  locale: string;
  path: string;
  title: string;
  absoluteTitle?: boolean;
  description: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const url = `/${locale}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: { en: `/en${path}`, de: `/de${path}`, "x-default": `/en${path}` },
    },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: locale === "de" ? "de_AT" : "en_GB",
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Plain text from the RSS HTML, cut at a word boundary. */
export function plainText(html: string, max = Infinity): string {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|\u00a0/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .normalize("NFKC") // the feed uses Unicode "bold" letters that search engines cannot read as words
    .replace(/\s+/g, " ")
    .replace(/ ([.,;:!?])/g, "$1")
    .trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

/** "HH:MM:SS", "MM:SS" or seconds → ISO 8601 duration. */
export function isoDuration(duration: string): string | undefined {
  const parts = duration.split(":").map(Number);
  if (!duration || parts.some(Number.isNaN)) return undefined;
  const seconds = parts.reduce((sum, part) => sum * 60 + part, 0);
  return `PT${Math.floor(seconds / 3600)}H${Math.floor((seconds % 3600) / 60)}M${seconds % 60}S`;
}

/** Company, website, podcast and host; included on every page. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "State of Innovation GmbH",
        url: SITE_URL,
        email: "office@state-of-innovation.com",
        telephone: "+43 676 4081222",
        vatID: "ATU83384106",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mahlerstraße 7/25",
          postalCode: "1010",
          addressLocality: "Wien",
          addressCountry: "AT",
        },
        brand: { "@type": "Brand", name: "MYLES Innovation", url: "https://myles-innovation.com/" },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: ["en", "de"],
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Martin Pattera",
        jobTitle: "Head Consultant",
        description: "Keynote speaker and host of The State of Innovation podcast",
        image: `${SITE_URL}/martin-pattera.jpg`,
        worksFor: { "@id": ORG_ID },
        knowsAbout: ["Outcome-Driven Innovation", "Jobs-to-be-Done", "Product Management", "Innovation Management"],
        sameAs: [MARTIN_LINKEDIN],
      },
      {
        "@type": "PodcastSeries",
        "@id": PODCAST_ID,
        name: SITE_NAME,
        url: `${SITE_URL}/en/podcast`,
        webFeed: RSS_FEED_URL,
        author: { "@id": PERSON_ID },
        publisher: { "@id": ORG_ID },
        sameAs: [SPOTIFY_URL],
      },
    ],
  };
}
