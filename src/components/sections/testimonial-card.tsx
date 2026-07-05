import { Quote } from "lucide-react";
import type { Testimonial } from "@/types/testimonial";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-sm p-6 md:p-8 flex flex-col shadow-sm">
      {/* Quote icon */}
      <Quote className="h-8 w-8 text-gray-300 mb-4 shrink-0" />

      {/* Quote text */}
      <blockquote className="text-gray-600 italic leading-relaxed mb-6 flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="pt-4 border-t border-gray-100">
        <p className="font-semibold text-black text-sm">
          {testimonial.author}
        </p>
        <p className="text-gray-500 text-sm">
          {testimonial.position}, {testimonial.company}
        </p>
        {testimonial.location && (
          <p className="text-gray-400 text-xs mt-1">{testimonial.location}</p>
        )}
      </div>
    </div>
  );
}
