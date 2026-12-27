import type { Metadata } from "next";
import { site, socials } from "@/data/site";

type PreviewImage = { url: string; alt: string };
type PreviewText = { path: string; title: string; description: string; image?: PreviewImage };

/** The site-wide card (app/opengraph-image.png), described without naming a place. */
const siteImage: PreviewImage = {
  url: "/opengraph-image.png",
  alt: "Muhammad Hamza Azeem, data scientist and ML engineer: Hi, I'm Hamza. I work on making deep learning reliable when the data changes.",
};

/**
 * Link-preview tags (Open Graph and X) for one page, so a link pasted into a message
 * shows that page's own title, text and image instead of the site-wide ones.
 * A page that sets these loses the site-wide image, so it always gets one here.
 */
export function pagePreview({ path, title, description, image = siteImage }: PreviewText): Pick<Metadata, "openGraph" | "twitter"> {
  const images = [{ url: image.url, width: 1200, height: 630, alt: image.alt }];
  return {
    openGraph: { type: "website", url: path, siteName: site.shortName, title, description, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, creator: socials.x.handle, images },
  };
}
