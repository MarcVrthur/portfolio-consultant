import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/types/case-study";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  isOpen: boolean;
  onToggle: () => void;
}

export default function CaseStudyCard({
  caseStudy,
  isOpen,
  onToggle,
}: CaseStudyCardProps) {
  return (
    <div className="border border-gray-200 rounded-sm overflow-hidden hover:shadow-md transition-all duration-300">
      {/* Header — always visible */}
      <button
        onClick={onToggle}
        className="w-full text-left p-6 flex items-start justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-inset"
        aria-expanded={isOpen}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <Badge
              variant="outline"
              className="text-xs text-gray-600 border-gray-300 bg-brand-50 rounded-sm"
            >
              {caseStudy.sector}
            </Badge>
            <span className="text-xs text-gray-400">{caseStudy.year}</span>
          </div>

          <h3 className="text-lg font-heading font-semibold text-black mb-1">
            {caseStudy.title}
          </h3>

          <p className="text-sm text-gray-500">
            {caseStudy.client}
          </p>
        </div>

        {/* Expand/collapse indicator */}
        <span
          className={`text-gray-600 text-xl transition-transform duration-300 shrink-0 ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>

      {/* Expanded details */}
      {isOpen && (
        <div className="px-6 pb-6 space-y-5 border-t border-gray-100 pt-5">
          {/* Contexte */}
          <div>
            <h4 className="text-sm font-semibold text-black uppercase tracking-wide mb-1">
              Contexte
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              {caseStudy.context}
            </p>
          </div>

          {/* Problématique */}
          <div>
            <h4 className="text-sm font-semibold text-black uppercase tracking-wide mb-1">
              Problématique
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              {caseStudy.problem}
            </p>
          </div>

          {/* Intervention */}
          <div>
            <h4 className="text-sm font-semibold text-black uppercase tracking-wide mb-1">
              Notre intervention
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              {caseStudy.intervention}
            </p>
          </div>

          {/* Résultats */}
          <div>
            <h4 className="text-sm font-semibold text-black uppercase tracking-wide mb-2">
              Résultats
            </h4>
            <ul className="space-y-1.5">
              {caseStudy.results.map((result, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-gray-700"
                >
                  <span className="text-gray-600 mt-0.5 shrink-0">▸</span>
                  {result}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
