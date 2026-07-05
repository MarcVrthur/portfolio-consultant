import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, MapPin, Globe, Languages } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import LinkButton from "@/components/ui/link-button";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";
import AnimatedSection from "@/components/shared/animated-section";
import { CONSULTANT_INFO } from "@/lib/constants";
import { personSchema } from "@/lib/structured-data";
import JsonLd from "@/components/shared/json-ld";
import Timeline from "@/components/sections/timeline";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez le parcours de Jean-Marc Kouassi, consultant senior en audit financier, expertise comptable et business development. 15 ans d'expérience au service des entreprises.",
};

const SKILLS = [
  "Audit financier (ISA)",
  "Normes comptables OHADA",
  "Normes IFRS",
  "Contrôle interne (COSO)",
  "Business planning",
  "Modélisation financière",
  "Due diligence",
  "Levée de fonds",
  "Fiscalité CEMAC/UEMOA",
  "Formation professionnelle",
];

const VALUES = [
  {
    title: "Rigueur",
    description:
      "Une méthodologie éprouvée, héritée des standards des grands cabinets internationaux. Chaque mission suit un processus structuré garantissant la qualité des livrables.",
  },
  {
    title: "Proximité",
    description:
      "Une relation directe avec le consultant senior, sans intermédiaire. Un engagement personnel sur chaque mission, quelle que soit sa taille.",
  },
  {
    title: "Impact",
    description:
      "Au-delà des recommandations, je m'engage sur la mise en œuvre concrète des actions. Mon succès se mesure à vos résultats.",
  },
  {
    title: "Éthique",
    description:
      "Indépendance, confidentialité et intégrité sont les piliers de ma pratique. Je refuse les missions pour lesquelles mon indépendance pourrait être compromise.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personSchema()} />

      {/* Hero */}
      <section className="py-16 md:py-24 bg-gray-50/50 border-b border-gray-100">
        <Container>
          <div className="grid md:grid-cols-5 gap-10 items-center">
            {/* Photo */}
            <div className="md:col-span-2">
              <div className="relative aspect-[3/4] bg-gray-200 rounded-sm overflow-hidden">
                {/* TODO: remplacer par la vraie photo professionnelle */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                  <span className="text-5xl mb-2">👤</span>
                  <span className="text-sm">Photo professionnelle</span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="md:col-span-3">
              <p className="text-gray-600 font-medium text-sm uppercase tracking-wider mb-2">
                Consultant Senior
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-black mb-4">
                {CONSULTANT_INFO.name}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Expert-comptable de formation, j&apos;ai forgé mon expertise
                pendant 10 ans au sein de cabinets Big 4 avant de rejoindre
                l&apos;industrie comme Directeur Administratif et Financier.
                Depuis 2022, j&apos;accompagne en tant que consultant
                indépendant les entreprises qui veulent structurer leur
                croissance et sécuriser leur développement.
              </p>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 text-gray-600 shrink-0" />
                  {CONSULTANT_INFO.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Globe className="h-4 w-4 text-gray-600 shrink-0" />
                  Intervention : {CONSULTANT_INFO.interventionZones[0]}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Languages className="h-4 w-4 text-gray-600 shrink-0" />
                  {CONSULTANT_INFO.languages.map((l) => l.language).join(" / ")}
                </div>
              </div>

              {/* CV Button */}
              <a
                href="/cv-example.pdf"
                download
                className="inline-flex items-center rounded-sm border border-brand-200 text-gray-700 hover:bg-brand-50 font-medium px-5 py-2.5 text-sm transition-colors"
              >
                <Download className="mr-2 h-4 w-4" />
                Télécharger le CV (PDF)
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Timeline / Parcours */}
      <Timeline />

      {/* Skills */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Compétences"
            title="Expertise technique et sectorielle"
          />
          <AnimatedSection>
            <div className="flex flex-wrap gap-2 mt-8">
              {SKILLS.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="px-4 py-2 text-sm rounded-sm font-normal bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-gray-50/50">
        <Container>
          <SectionHeading
            eyebrow="Valeurs"
            title="Ma philosophie de travail"
            centered
          />
          <AnimatedSection delay={0.1}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {VALUES.map((value) => (
                <div
                  key={value.title}
                  className="bg-white border border-gray-200 rounded-sm p-6 hover:shadow-md transition-shadow duration-300"
                >
                  <h3 className="text-lg font-heading font-semibold text-black mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-black mb-4">
              Discutons de votre projet
            </h2>
            <p className="text-gray-600 mb-6">
              Chaque entreprise est unique. Prenons le temps d&apos;échanger
              pour comprendre vos enjeux et définir la meilleure approche.
            </p>
            <LinkButton
              href="/contact"
              variant="primary"
              size="lg"
              className="px-8 py-3.5"
            >
              Me contacter
              <ArrowRight className="ml-2 h-4 w-4" />
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
