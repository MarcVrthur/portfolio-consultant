import SectionHeading from "@/components/shared/section-heading";
import Container from "@/components/shared/container";
import AnimatedSection from "@/components/shared/animated-section";
import TimelineItem from "./timeline-item";

{/* TODO: remplacer par le parcours réel du consultant */}
const CAREER_STEPS = [
  {
    year: "2010",
    title: "Diplôme d'Expertise Comptable (DESCOGEF)",
    description:
      "Obtention du Diplôme d'Études Supérieures Comptables, Option Finance et Gestion. Major de promotion.",
  },
  {
    year: "2010 – 2015",
    title: "Auditeur Senior, Cabinet Big 4 — Paris / Abidjan",
    description:
      "Audit de groupes cotés et de filiales en Afrique. Spécialisation en audit des institutions financières et des groupes industriels. Encadrement d'équipes de 3 à 8 auditeurs.",
  },
  {
    year: "2015 – 2018",
    title: "Manager Audit & Advisory, Cabinet international — Abidjan",
    description:
      "Pilotage de missions d'audit et de conseil pour des PME et groupes ouest-africains. Développement du portefeuille clients régional. Expertise OHADA et normes IFRS.",
  },
  {
    year: "2018 – 2022",
    title: "Directeur Administratif et Financier, Groupe industriel — Côte d'Ivoire",
    description:
      "Gestion d'un budget de 20 milliards FCFA. Structuration de la direction financière, mise en place du contrôle interne, supervision de la levée de fonds.",
  },
  {
    year: "2022 – Aujourd'hui",
    title: "Consultant indépendant — Audit, Expertise Comptable & Business Development",
    description:
      "Création du cabinet. Accompagnement de PME, ONG et groupes internationaux dans leurs projets de croissance, de structuration financière et d'implantation en Afrique.",
  },
];

export default function Timeline() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Mon parcours"
          title="15 ans d'expertise au service des entreprises"
          description="Un parcours forgé dans les plus grands cabinets internationaux et enrichi par une expérience terrain en entreprise."
        />

        <AnimatedSection delay={0.2}>
          <div className="mt-12 max-w-2xl">
            {CAREER_STEPS.map((step, index) => (
              <TimelineItem
                key={index}
                year={step.year}
                title={step.title}
                description={step.description}
                isLast={index === CAREER_STEPS.length - 1}
              />
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
