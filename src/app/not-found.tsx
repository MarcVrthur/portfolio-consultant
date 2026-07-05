import { ArrowLeft } from "lucide-react";
import LinkButton from "@/components/ui/link-button";
import Container from "@/components/shared/container";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Container>
        <div className="text-center max-w-md mx-auto py-20">
          <p className="text-7xl font-heading font-bold text-brand-200 mb-4">
            404
          </p>
          <h1 className="text-2xl md:text-3xl font-heading font-semibold text-black mb-3">
            Page introuvable
          </h1>
          <p className="text-gray-600 mb-8">
            La page que vous recherchez n&apos;existe pas ou a été déplacée.
          </p>
          <LinkButton
            href="/"
            variant="primary"
            className="px-6 py-3"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour à l&apos;accueil
          </LinkButton>
        </div>
      </Container>
    </div>
  );
}
