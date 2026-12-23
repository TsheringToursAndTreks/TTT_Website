import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

const OG_IMAGE = {
  url: "/img/tigers-nest.jpg",
  width: 1600,
  height: 1067,
  alt: "Paro Taktsang, the Tiger's Nest monastery, Bhutan",
};

/* Next.js replaces openGraph and twitter wholesale rather than merging them,
   so every page has to supply the full set or it inherits the homepage's. */
export function pageMetadata({
  title,
  description,
  path,
  socialDescription = description,
}: {
  title: string;
  description: string;
  path: string;
  socialDescription?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: path,
      title,
      description: socialDescription,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: socialDescription,
      images: [OG_IMAGE.url],
    },
  };
}
