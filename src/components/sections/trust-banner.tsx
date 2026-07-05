import { Award, BookOpen, Building, GraduationCap } from "lucide-react";
import Container from "@/components/shared/container";

{/* TODO: remplacer par les vraies certifications, diplômes et affiliations du consultant */}
const CERTIFICATIONS = [
  {
    icon: GraduationCap,
    label: "DESCOGEF",
    detail: "Diplôme d'Études Supérieures Comptables et de Gestion Financière",
  },
  {
    icon: Award,
    label: "Ordre des Experts-Comptables",
    detail: "Membre de l'Ordre National des Experts-Comptables",
  },
  {
    icon: Building,
    label: "Big 4 Alumni",
    detail: "10 ans d'expérience en cabinet international (Audit & Advisory)",
  },
  {
    icon: BookOpen,
    label: "Normes OHADA & IFRS",
    detail: "Maîtrise des référentiels comptables ouest-africain et international",
  },
];

export default function TrustBanner() {
  return (
    <section className="py-14 bg-gray-100 border-y border-gray-200">
      <Container>
        <p className="text-center text-xs md:text-sm text-gray-400 uppercase tracking-[0.2em] font-medium mb-10">
          Certifications &amp; Affiliations
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.label}
              className="flex flex-col items-center text-center gap-3 bg-white border border-gray-200 rounded-sm p-5 shadow-sm"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-brand-50 text-brand-700">
                <cert.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-black mb-0.5">
                  {cert.label}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed max-w-[180px]">
                  {cert.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
