import type { Metadata } from "next";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et protection des données personnelles.",
  robots: { index: false, follow: true },
};

export default function ConfidentialitePage() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="max-w-3xl mx-auto">
          <SectionHeading title="Politique de confidentialité" centered />

          <div className="prose max-w-none mt-12 space-y-8 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                1. Collecte des données
              </h2>
              <p>
                Les données personnelles collectées via le formulaire de contact
                (nom, prénom, email, téléphone, entreprise, message) sont
                exclusivement destinées à traiter votre demande et à vous
                recontacter dans le cadre de nos échanges professionnels.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                2. Finalité du traitement
              </h2>
              <p>Vos données sont utilisées pour :</p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Répondre à vos demandes de contact et de devis</li>
                <li>
                  Vous informer sur les services proposés (uniquement si vous
                  avez consenti à être recontacté)
                </li>
                <li>
                  L&apos;envoi de la newsletter (uniquement si vous vous y êtes
                  inscrit)
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                3. Conservation des données
              </h2>
              <p>
                Vos données sont conservées pendant une durée de 3 ans à compter
                de notre dernier échange. Les données de newsletter sont
                conservées jusqu&apos;à votre désinscription.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                4. Vos droits
              </h2>
              <p>
                Conformément au Règlement Général sur la Protection des Données
                (RGPD) et aux lois locales applicables, vous disposez d&apos;un
                droit d&apos;accès, de rectification, d&apos;effacement et de
                portabilité de vos données. Pour exercer ces droits, contactez
                l&apos;éditeur par email.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                5. Cookies
              </h2>
              <p>
                Ce site n&apos;utilise pas de cookies publicitaires. Les seuls
                cookies éventuellement déposés sont des cookies techniques
                nécessaires au fonctionnement du site ou des cookies
                d&apos;analyse d&apos;audience anonymisés.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-black mb-3">
                6. Contact
              </h2>
              <p>
                Pour toute question relative à la protection de vos données,
                vous pouvez nous contacter par email à l&apos;adresse indiquée
                dans les mentions légales.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
