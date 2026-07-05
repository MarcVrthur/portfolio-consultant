/* ─── JsonLd ─── */
type JsonLdProps = {
  /** Données structurées JSON-LD à injecter dans le head */
  data: Record<string, unknown>;
};

/**
 * Composant qui injecte un bloc JSON-LD dans le <head> de la page.
 * À utiliser dans un layout ou une page pour le SEO.
 *
 * @example
 * <JsonLd data={personSchema()} />
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

export default JsonLd;
