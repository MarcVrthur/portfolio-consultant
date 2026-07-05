import { ArrowRight, CheckCircle, Lightbulb, SearchCheck, BookOpenCheck, Rocket, Handshake, Landmark, GraduationCap, type LucideIcon } from "lucide-react";
import LinkButton from "@/components/ui/link-button";
import type { ServiceData } from "@/types/service";
import ServiceMethodology from "./service-methodology";

const ICON_MAP: Record<string, LucideIcon> = {
  SearchCheck, BookOpenCheck, Rocket, Handshake, Landmark, GraduationCap,
};

interface ServiceDetailProps {
  service: ServiceData;
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  const IconComponent = ICON_MAP[service.icon];

  return (
    <section
      id={service.id}
      className="py-16 md:py-20 border-b border-gray-100 last:border-0 scroll-mt-20"
    >
      <div className="grid md:grid-cols-3 gap-10">
        {/* ─── Left: contenu principal ─── */}
        <div className="md:col-span-2 space-y-6">
          {/* Titre avec icône */}
          <div className="flex items-start gap-4">
            {IconComponent && (
              <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-brand-50 text-gray-700 shrink-0 mt-1">
                <IconComponent className="h-6 w-6" />
              </div>
            )}
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-black">
              {service.title}
            </h2>
          </div>

          <p className="text-gray-700 leading-relaxed text-base md:text-lg">
            {service.fullDescription}
          </p>

          {/* Key points checklist */}
          {service.keyPoints && service.keyPoints.length > 0 && (
            <div className="bg-gray-50/50 border border-gray-200 rounded-sm p-5">
              <h4 className="font-heading font-semibold text-black mb-3 text-sm uppercase tracking-wide">
                Points clés
              </h4>
              <ul className="space-y-1.5">
                {service.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle className="h-4 w-4 text-signature-800 shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Pour qui */}
          <div className="bg-brand-50 border border-gray-200 rounded-sm p-5">
            <h4 className="font-heading font-semibold text-black mb-2 text-sm uppercase tracking-wide">
              Pour qui&nbsp;?
            </h4>
            <p className="text-gray-700 text-sm md:text-base">
              {service.targetAudience}
            </p>
          </div>

          {/* Use case */}
          {service.useCase && (
            <div className="bg-brand-50 border border-gray-200 rounded-sm p-5">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="h-4 w-4 text-gray-600" />
                <h4 className="font-heading font-semibold text-black text-sm uppercase tracking-wide">
                  Cas concret
                </h4>
              </div>
              <p className="text-gray-700 text-sm md:text-base">
                {service.useCase}
              </p>
            </div>
          )}

          {/* Methodology */}
          <ServiceMethodology steps={service.methodology} />

          {/* CTA contextuel après méthodologie */}
          <div className="pt-2">
            <LinkButton
              href="/contact"
              variant="primary"
              className="px-6 py-3.5"
            >
              Besoin de ce service&nbsp;? Échanger sur votre projet
              <ArrowRight className="ml-2 h-4 w-4" />
            </LinkButton>
          </div>

          {/* Deliverables */}
          {service.deliverables.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <h3 className="text-xl font-heading font-semibold text-black">
                Livrables
              </h3>
              <ul className="space-y-2">
                {service.deliverables.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-signature-800 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm md:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ─── Right: sidebar ─── */}
        <div className="space-y-4">
          <div className="sticky top-24 border border-gray-200 rounded-sm p-5 space-y-4">
            <h4 className="font-heading font-semibold text-black text-sm uppercase tracking-wide">
              En bref
            </h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">
                  Durée typique
                </p>
                <p className="text-gray-700 font-medium">
                  {/* TODO: personnaliser par service */}
                  2 à 8 semaines selon le périmètre
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">
                  Zone d&apos;intervention
                </p>
                <p className="text-gray-700 font-medium">
                  Afrique de l&apos;Ouest & International
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">
                  Modalité
                </p>
                <p className="text-gray-700 font-medium">
                  Présentiel, distanciel ou hybride
                </p>
              </div>
            </div>
            <LinkButton
              href="/contact"
              variant="outline"
              className="w-full"
            >
              Discutons de votre projet →
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
