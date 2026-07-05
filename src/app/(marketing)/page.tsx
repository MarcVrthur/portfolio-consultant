import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { getLatestPosts } from "@/lib/blog";
import { personSchema, professionalServiceSchema } from "@/lib/structured-data";
import JsonLd from "@/components/shared/json-ld";
import Hero from "@/components/sections/hero";
import TrustBanner from "@/components/sections/trust-banner";
import ExpertiseCards from "@/components/sections/expertise-cards";
import WhyChooseUs from "@/components/sections/why-choose-us";
import CTABanner from "@/components/sections/cta-banner";
import { TestimonialCardSkeleton, BlogCardSkeleton } from "@/components/shared/skeleton-card";

/* Lazy loading des sections sous la ligne de flottaison */
const TestimonialCarousel = dynamic(
  () => import("@/components/sections/testimonial-carousel"),
  {
    loading: () => (
      <section className="py-20 md:py-28 bg-gray-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <div className="h-4 w-28 bg-gray-200 rounded mx-auto animate-pulse" />
            <div className="h-8 w-72 bg-gray-200 rounded mx-auto animate-pulse" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <TestimonialCardSkeleton />
            <TestimonialCardSkeleton />
          </div>
        </div>
      </section>
    ),
  }
);

const LatestArticles = dynamic(
  () => import("@/components/sections/latest-articles"),
  {
    loading: () => (
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <div className="h-4 w-28 bg-gray-200 rounded mx-auto animate-pulse" />
            <div className="h-8 w-72 bg-gray-200 rounded mx-auto animate-pulse" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <BlogCardSkeleton />
            <BlogCardSkeleton />
            <BlogCardSkeleton />
          </div>
        </div>
      </section>
    ),
  }
);

export const metadata: Metadata = {
  title: "Audit Financier, Expertise Comptable & Business Development",
  description:
    "Consultant indépendant spécialisé en audit financier, expertise comptable et développement commercial. J'accompagne PME, groupes et institutions en Afrique de l'Ouest et à l'international.",
  alternates: { canonical: "/" },
};

/**
 * Page d'accueil.
 *
 * Structure SEO :
 * - <title>  : défini dans `metadata` ci-dessus → SERP title = "Audit Financier… | Jean-Marc Kouassi"
 * - <h1>     : dans le composant <Hero /> (src/components/sections/hero.tsx)
 *              "Structurer et développer votre entreprise"
 * - JSON-LD  : Person + ProfessionalService (injectés via <JsonLd />)
 */
export default async function HomePage() {
  const latestPosts = getLatestPosts(3);

  return (
    <>
      <JsonLd data={personSchema()} />
      <JsonLd data={professionalServiceSchema()} />

      {/* Above the fold — chargées immédiatement */}
      <Hero />
      <TrustBanner />
      <ExpertiseCards />
      <WhyChooseUs />

      {/* Below the fold — lazy loaded */}
      <TestimonialCarousel />
      <LatestArticles articles={latestPosts} />
      <CTABanner />
    </>
  );
}
