import type { Metadata } from "next";
import { Inter, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

/* ─── FONTS ─── */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* ─── GLOBAL METADATA ─── */
export const metadata: Metadata = {
  metadataBase: new URL((process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com").replace(/\/$/,+"")),
  title: {
    default: "Jean-Marc Kouassi — Audit Financier, Expertise Comptable & Business Development",
    template: "%s | Jean-Marc Kouassi",
  },
  description:
    "Consultant indépendant spécialisé en audit financier, expertise comptable et développement commercial. Basé en Afrique de l'Ouest, j'accompagne PME, groupes et institutions dans leurs projets de croissance et de structuration financière.",
  keywords: [
    "audit financier",
    "expertise comptable",
    "business development",
    "consultant",
    "Afrique de l'Ouest",
    "Côte d'Ivoire",
    "conseil stratégique",
    "levée de fonds",
    "structuration financière",
  ],
  authors: [{ name: "Jean-Marc Kouassi" }],
  creator: "Jean-Marc Kouassi",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
    siteName: "Jean-Marc Kouassi Consulting",
    title: "Jean-Marc Kouassi — Audit Financier & Business Development",
    description:
      "Consultant indépendant en audit financier, expertise comptable et développement commercial.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jean-Marc Kouassi — Audit Financier & Business Development",
    description:
      "Consultant indépendant en audit financier, expertise comptable et développement commercial.",
    /* TODO: remplacer par le handle Twitter réel */
    // creator: "@jeanmarckouassi",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "YP0IPNnPvrwL8vqDhH43Mw11r_FgE2x0uX_BWa_Ap0s",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${ibmPlexSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {/* Skip-to-content — accessibilité WCAG 2.4.1 */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-brand-800 focus:text-white focus:px-4 focus:py-3 focus:rounded-sm focus:text-sm focus:font-medium focus:outline-none focus:ring-2 focus:ring-brand-600"
        >
          Passer au contenu principal
        </a>
        {children}
      </body>
    </html>
  );
}
