import type { Metadata } from "next";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site.",
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="max-w-3xl mx-auto">
          <SectionHeading title="Mentions légales" centered />

          <div className="prose max-w-none mt-12 space-y-8 text-gray-700 leading-relaxed">
            {/* TODO: Remplacer par les vraies informations légales du consultant */}

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                Éditeur du site
              </h2>
              <p>
                Le site internet <strong>[URL à renseigner]</strong> est édité par :
              </p>
              <ul className="list-none pl-0 mt-2 space-y-1">
                <li>
                  <strong>Nom :</strong> [Nom complet du consultant]
                </li>
                <li>
                  <strong>Forme juridique :</strong> Entreprise individuelle / EURL / SASU
                </li>
                <li>
                  <strong>Adresse :</strong> [Adresse du siège]
                </li>
                <li>
                  <strong>Email :</strong> [Email de contact]
                </li>
                <li>
                  <strong>Téléphone :</strong> [Numéro de téléphone]
                </li>
                <li>
                  <strong>N° d&apos;identification fiscale :</strong> [Numéro]
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                Directeur de la publication
              </h2>
              <p>[Nom du consultant], en qualité de [Fonction].</p>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                Hébergeur
              </h2>
              <p>
                Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                Propriété intellectuelle
              </h2>
              <p>
                L&apos;ensemble du contenu de ce site (textes, images, logo, structure) est protégé par les lois en vigueur sur la propriété intellectuelle. Toute reproduction, représentation ou exploitation sans autorisation écrite préalable est interdite.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                Limitation de responsabilité
              </h2>
              <p>
                Les informations contenues sur ce site sont fournies à titre informatif. L&apos;éditeur s&apos;efforce d&apos;en garantir l&apos;exactitude mais ne saurait être tenu responsable des erreurs ou omissions.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
