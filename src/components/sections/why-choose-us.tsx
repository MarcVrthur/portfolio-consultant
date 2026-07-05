"use client";

import { motion } from "framer-motion";
import { Shield, MapPin, Target } from "lucide-react";
import Container from "@/components/shared/container";
import { useCountUp } from "@/hooks/use-count-up";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { CONSULTANT_INFO } from "@/lib/constants";

const DIFFERENTIATORS = [
  {
    icon: Shield,
    title: "Rigueur Big 4",
    description:
      "Méthodologie éprouvée issue des standards internationaux d'audit et de conseil.",
  },
  {
    icon: MapPin,
    title: "Expertise locale",
    description:
      "Connaissance approfondie du tissu économique ouest-africain et des normes OHADA.",
  },
  {
    icon: Target,
    title: "Approche sur mesure",
    description:
      "Des solutions adaptées à votre contexte. Chaque mission est unique.",
  },
];

const STATS = [
  { target: CONSULTANT_INFO.yearsOfExperience, suffix: "+", label: "Années d'expérience" },
  { target: CONSULTANT_INFO.missionsCount, suffix: "+", label: "Missions réalisées" },
  { target: CONSULTANT_INFO.sectorsCount, suffix: "", label: "Secteurs couverts" },
  { target: 98, suffix: "%", label: "Satisfaction client" },
];

function StatCounter({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const { count, ref } = useCountUp(target, 1500, true);
  return (
    <div
      ref={ref}
      className="bg-brand-700/50 border border-brand-600/40 rounded-sm p-6 md:p-8 text-center hover:bg-brand-700/70 hover:border-brand-500/50 hover:-translate-y-0.5 transition-all duration-300"
    >
      <p className="text-3xl md:text-5xl font-heading font-bold text-white mb-2 tabular-nums">
        {count}
        {suffix}
      </p>
      <p className="text-brand-200 text-sm md:text-base">{label}</p>
    </div>
  );
}

export default function WhyChooseUs() {
  const reduced = useReducedMotion();


  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-brand-800 to-brand-900">
      <Container>
        {/* Section heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-brand-200">
            Pourquoi me choisir
          </p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight">
            L&apos;excellence au service de votre réussite
          </h2>
        </div>

        {/* Stats avec compteurs animés */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10">
          {STATS.map((stat) => (
            <StatCounter
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        {/* Differentiators avec stagger */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {DIFFERENTIATORS.map((item, index) => {
            const cardClass =
              "flex items-start gap-4 bg-brand-700/70 border border-brand-500/40 rounded-sm p-5 hover:bg-brand-700/85 hover:border-brand-400/50 hover:-translate-y-0.5 hover:shadow-dark-md transition-all duration-300";

            if (reduced) {
              return (
                <div key={item.title} className={cardClass}>
                  <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-signature-600/40 text-signature-200 shrink-0">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-heading font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-brand-200 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            }

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.12 }}
                className={cardClass}
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-signature-600/40 text-signature-200 shrink-0">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-heading font-semibold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-brand-200 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
