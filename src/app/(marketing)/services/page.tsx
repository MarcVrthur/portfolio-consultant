import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import LinkButton from "@/components/ui/link-button";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";
import ServiceDetail from "@/components/service/service-detail";
import ServicesNav from "@/components/service/services-nav";
import { SERVICES } from "@/lib/constants";
import { professionalServiceSchema } from "@/lib/structured-data";
import JsonLd from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Audit financier, expertise comptable, business planning, développement commercial, structuration financière et formation. Une offre complète pour vos projets.",
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={professionalServiceSchema()} />

      {/* Hero */}
      <section className="py-16 md:py-24 bg-gray-50/50 border-b border-gray-100">
        <Container>
          <SectionHeading
            eyebrow="Mes services"
            title="Une offre complète pour accompagner votre croissance"
            description="De l'audit au développement commercial, chaque service est conçu pour répondre aux besoins spécifiques des entreprises en Afrique de l'Ouest."
          />
        </Container>
      </section>

      {/* Sticky anchor navigation */}
      <ServicesNav />

      {/* Service details */}
      <section className="py-8 md:py-12">
        <Container>
          {SERVICES.map((service) => (
            <ServiceDetail key={service.id} service={service} />
          ))}
        </Container>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 md:py-24 bg-brand-800">
        <Container>
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-white mb-4">
              Un besoin spécifique&nbsp;?
            </h2>
            <p className="text-gray-300 mb-8">
              Chaque entreprise est unique. Contactez-moi pour discuter d&apos;une mission sur mesure adaptée à votre contexte.
            </p>
            <LinkButton
              href="/contact"
              variant="primary"
              size="lg"
              className="px-8 py-3.5"
            >
              Demander un devis
              <ArrowRight className="ml-2 h-4 w-4" />
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
