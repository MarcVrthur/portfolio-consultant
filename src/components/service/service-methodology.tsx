import type { MethodologyStep } from "@/types/service";

interface ServiceMethodologyProps {
  steps: MethodologyStep[];
}

export default function ServiceMethodology({ steps }: ServiceMethodologyProps) {
  if (steps.length === 0) return null;

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-heading font-semibold text-black">
        Méthodologie
      </h3>

      <div className="space-y-0">
        {steps.map((step, index) => (
          <div
            key={step.step}
            className={`flex gap-4 p-4 md:p-5 ${
              index < steps.length - 1
                ? "border-b border-gray-100"
                : ""
            }`}
          >
            {/* Step number */}
            <div className="w-10 h-10 rounded-sm bg-brand-800 text-white flex items-center justify-center shrink-0 text-sm font-semibold">
              {step.step}
            </div>

            {/* Content */}
            <div>
              <h4 className="font-heading font-semibold text-black mb-1">
                {step.title}
              </h4>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
