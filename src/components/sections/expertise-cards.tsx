import {
  SearchCheck,
  BookOpenCheck,
  Rocket,
  Handshake,
  Landmark,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/shared/section-heading";
import Container from "@/components/shared/container";
import ExpertiseCard from "./expertise-card";
import { SERVICES } from "@/lib/constants";

/* Mapping des noms d'icônes → composants Lucide */
const ICON_MAP: Record<string, LucideIcon> = {
  SearchCheck,
  BookOpenCheck,
  Rocket,
  Handshake,
  Landmark,
  GraduationCap,
};

export default function ExpertiseCards() {
  return (
    <section id="expertises" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Mes expertises"
          title="Une expertise complète à votre service"
          description="De l'audit au développement commercial, je mobilise des compétences complémentaires pour répondre à vos enjeux les plus critiques."
          centered
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {SERVICES.map((service, index) => {
            const IconComponent = ICON_MAP[service.icon];
            return (
              <ExpertiseCard
                key={service.id}
                id={service.id}
                index={index}
                icon={
                  IconComponent ? (
                    <IconComponent className="h-6 w-6" />
                  ) : null
                }
                title={service.title}
                shortDescription={service.shortDescription}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
