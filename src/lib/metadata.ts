/* ─── Constructeur de métadonnées SEO par page ─── */
import type { Metadata } from "next";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com").replace(/\/$/, "");
const SITE_NAME = "Jean-Marc Kouassi Consulting";
const DEFAULT_DESCRIPTION =
  "Consultant indépendant spécialisé en audit financier, expertise comptable et développement commercial en Afrique de l'Ouest.";

interface PageMetadataParams {
  title: string;
  description?: string;
  ogImage?: string;
  noIndex?: boolean;
  canonical?: string;
}

export function buildPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  ogImage,
  noIndex = false,
  canonical,
}: PageMetadataParams): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    alternates: canonical ? { canonical } : undefined,
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: "fr_FR",
      siteName: SITE_NAME,
      url: canonical,
      ...(ogImage
        ? { images: [{ url: ogImage, width: 1200, height: 630 }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}
