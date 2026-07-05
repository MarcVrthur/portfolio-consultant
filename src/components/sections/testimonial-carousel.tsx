"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/shared/section-heading";
import Container from "@/components/shared/container";
import TestimonialCard from "./testimonial-card";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const total = TESTIMONIALS.length;

  const goNext = () => setCurrent((prev) => (prev + 1) % total);
  const goPrev = () => setCurrent((prev) => (prev - 1 + total) % total);

  if (total === 0) return null;

  return (
    <section className="py-20 md:py-28 bg-gray-50/50">
      <Container>
        <SectionHeading
          eyebrow="Témoignages"
          title="La satisfaction de mes clients"
          description="Ils m'ont fait confiance pour leurs projets les plus stratégiques."
          centered
        />

        {/* Desktop: grid of all testimonials */}
        <div className="hidden md:grid md:grid-cols-2 gap-6 mt-12">
          {TESTIMONIALS.slice(0, 4).map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>

        {/* Mobile: single card with navigation */}
        <div className="md:hidden mt-12">
          <TestimonialCard testimonial={TESTIMONIALS[current]} />

          {/* Navigation dots + arrows */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={goPrev}
              className="p-2 rounded-sm hover:bg-gray-100 text-gray-500 transition-colors"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === current ? "bg-brand-800" : "bg-gray-300"
                  }`}
                  aria-label={`Témoignage ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              className="p-2 rounded-sm hover:bg-gray-100 text-gray-500 transition-colors"
              aria-label="Témoignage suivant"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
