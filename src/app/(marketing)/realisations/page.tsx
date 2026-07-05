import type { Metadata } from "next";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";
import CaseStudyGrid from "@/components/realisation/case-study-grid";
import { caseStudiesSchema } from "@/lib/structured-data";
import { CASE_STUDIES } from "@/lib/constants";
import JsonLd from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Découvrez une sélection de missions récentes en audit, conseil financier et business development. Des résultats concrets pour des clients variés.",
};

export default function RealisationsPage() {
  return (
    <>
      <JsonLd data={caseStudiesSchema(CASE_STUDIES)} />

      {/* Hero */}
      <section className="py-16 md:py-24 bg-gray-50/50 border-b border-gray-100">
        <Container>
          <SectionHeading
            eyebrow="Réalisations"
            title="Des résultats concrets pour mes clients"
            description="Une sélection de missions représentatives de mon expertise, tous secteurs confondus. Par souci de confidentialité, certains noms de clients sont volontairement anonymisés."
          />
        </Container>
      </section>

      {/* Case studies */}
      <section className="py-16 md:py-24">
        <Container>
          {/* TODO: remplacer par les vraies études de cas du consultant */}
          <CaseStudyGrid />
        </Container>
      </section>
    </>
  );
}
