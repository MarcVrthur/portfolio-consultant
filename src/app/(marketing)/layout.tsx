import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import StickyCTA from "@/components/layout/sticky-cta";
import ReadingProgress from "@/components/layout/reading-progress";
import ExitIntent from "@/components/layout/exit-intent";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ReadingProgress />
      <Header />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <StickyCTA />
      <ExitIntent />
    </>
  );
}
