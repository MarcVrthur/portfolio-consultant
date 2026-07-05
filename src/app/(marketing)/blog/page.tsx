import type { Metadata } from "next";
import Container from "@/components/shared/container";
import SectionHeading from "@/components/shared/section-heading";
import Breadcrumb from "@/components/layout/breadcrumb";
import BlogListClient from "./blog-list-client";
import { getAllBlogPostsMeta } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Analyses, conseils pratiques et actualités sur l'audit financier, l'expertise comptable et le business development en Afrique de l'Ouest.",
};

export default function BlogPage() {
  const allPosts = getAllBlogPostsMeta();

  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gray-50/50 border-b border-gray-100">
        <Container>
          <Breadcrumb
            className="mb-6"
            items={[
              { label: "Accueil", href: "/" },
              { label: "Blog" },
            ]}
          />
          <SectionHeading
            eyebrow="Blog & Insights"
            title="Analyses, conseils et actualités"
            description="Retrouvez mes réflexions sur l'audit, la finance, le business development et l'actualité économique régionale."
          />
        </Container>
      </section>

      {/* Articles */}
      <section className="py-16 md:py-24">
        <Container>
          <BlogListClient posts={allPosts} />
        </Container>
      </section>
    </>
  );
}
