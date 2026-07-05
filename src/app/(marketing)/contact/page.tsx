import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, Globe } from "lucide-react";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";
import ContactForm from "@/components/sections/contact-form";
import { CONSULTANT_INFO, SOCIAL_LINKS } from "@/lib/constants";
import { professionalServiceSchema } from "@/lib/structured-data";
import JsonLd from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Prenez contact pour discuter de votre projet. Premier entretien sans engagement. Basé à Abidjan, j'interviens en Afrique de l'Ouest et à l'international.",
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={professionalServiceSchema()} />

      {/* Hero */}
      <section className="py-16 md:py-24 bg-gray-50/50 border-b border-gray-100">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title="Discutons de votre projet"
            description="Premier entretien sans engagement. Expliquez-moi votre besoin et je vous proposerai une approche adaptée."
          />
        </Container>
      </section>

      {/* Form + Info */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid md:grid-cols-3 gap-12">
            {/* Contact form */}
            <div className="md:col-span-2">
              <h2 className="text-xl font-heading font-semibold text-black mb-6">
                Envoyez-moi un message
              </h2>
              <ContactForm />
            </div>

            {/* Contact info sidebar */}
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-heading font-semibold text-black mb-4">
                  Coordonnées
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-gray-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      {/* TODO: remplacer par le vrai email */}
                      <a
                        href={`mailto:${CONSULTANT_INFO.email}`}
                        className="text-gray-700 hover:text-gray-700 transition-colors"
                      >
                        {CONSULTANT_INFO.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-gray-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-400">Téléphone</p>
                      {/* TODO: remplacer par le vrai numéro */}
                      <a
                        href={`tel:${CONSULTANT_INFO.phone}`}
                        className="text-gray-700 hover:text-gray-700 transition-colors"
                      >
                        {CONSULTANT_INFO.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gray-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-400">Adresse</p>
                      <p className="text-gray-700">
                        {CONSULTANT_INFO.location}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Availability */}
              <div>
                <h3 className="text-lg font-heading font-semibold text-black mb-4">
                  Disponibilité
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-gray-600 shrink-0 mt-0.5" />
                    <p className="text-gray-700 text-sm">
                      Délai de réponse moyen : 24 à 48 heures ouvrées
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-gray-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-400 mb-1">
                        Zones d&apos;intervention
                      </p>
                      <ul className="space-y-1">
                        {CONSULTANT_INFO.interventionZones.map((zone) => (
                          <li
                            key={zone}
                            className="text-gray-700 text-sm"
                          >
                            {zone}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social links */}
              <div>
                <h3 className="text-lg font-heading font-semibold text-black mb-4">
                  Réseaux professionnels
                </h3>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-600 hover:text-gray-700 transition-colors border border-gray-200 rounded-sm px-3 py-1.5"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
