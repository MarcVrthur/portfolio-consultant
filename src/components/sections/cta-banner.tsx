import { ArrowRight } from "lucide-react";
import LinkButton from "@/components/ui/link-button";
import Container from "@/components/shared/container";

export default function CTABanner() {
  return (
    <section className="py-20 md:py-28 bg-brand-800 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-100/20 rounded-full translate-x-1/3 -translate-y-1/3" />

      <Container>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-white mb-4">
            Prêt à donner une nouvelle dimension à votre entreprise&nbsp;?
          </h2>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Contactez-moi pour échanger sur votre projet. Premier entretien sans
            engagement.
          </p>
          <LinkButton
            href="/contact"
            variant="primary"
            size="lg"
            className="px-8 py-3.5"
          >
            Échanger sur votre projet
            <ArrowRight className="ml-2 h-4 w-4" />
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
