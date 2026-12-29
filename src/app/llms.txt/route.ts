import { fetchEpisodes } from "@/lib/rss";
import { MARTIN_LINKEDIN, RSS_FEED_URL, SITE_URL, SPOTIFY_URL, plainText } from "@/lib/seo";

export const dynamic = "force-static";
export const revalidate = 21600;

export async function GET() {
  const episodes = await fetchEpisodes();
  const list = episodes
    .filter((ep) => ep.slug)
    .map((ep) => {
      const date = new Date(ep.pubDate).toISOString().slice(0, 10);
      const title = ep.title.replace(/[[\]]/g, "");
      return `- [${title}](${SITE_URL}/en/podcast/${ep.slug}): ${date}. ${plainText(ep.description, 220)}`;
    })
    .join("\n");

  const body = `# The State of Innovation

> Podcast and keynote site about how innovation works in practice. Host Martin Pattera talks to innovators from companies and the innovation community about their personal "state of innovation": what works, what has changed and what comes next. Published by State of Innovation GmbH, Vienna, Austria.

Key facts:
- Topics: Outcome-Driven Innovation (ODI), Jobs-to-be-Done (JTBD), product management, digital transformation, AI in innovation
- Episodes published: ${episodes.length}, in German and English
- The website is available in English (/en) and German (/de)
- Host and keynote speaker: Martin Pattera, Head Consultant at State of Innovation GmbH, with more than 20 years of experience in innovation consulting. Earlier positions include EDIZON Innovation, MYLES Strategy & Innovation GmbH and Roland Berger
- Managing Director of State of Innovation GmbH: Philipp Pattera
- MYLES Innovation is the consulting brand of State of Innovation GmbH: https://myles-innovation.com/

## Main pages

- [Home](${SITE_URL}/en): Overview, latest episodes and about the host
- [Podcast](${SITE_URL}/en/podcast): All episodes
- [Keynote speaking](${SITE_URL}/en/keynote): Speaking topics, clients, testimonials and lectures
- [Booking](${SITE_URL}/en/booking): Book Martin Pattera as a speaker or apply as a podcast guest
- [Imprint and privacy](${SITE_URL}/en/imprint): Company details

## Listen and follow

- [Spotify](${SPOTIFY_URL})
- [RSS feed](${RSS_FEED_URL})
- [Martin Pattera on LinkedIn](${MARTIN_LINKEDIN})

## Episodes

${list}

## Contact

State of Innovation GmbH, Mahlerstraße 7/25, 1010 Vienna, Austria. office@state-of-innovation.com, +43 676 4081222

## Optional

- [MYLES Innovation: articles on ODI and Jobs-to-be-Done](https://myles-innovation.com/llms.txt)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
