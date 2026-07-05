"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface ExpertiseCardProps {
  id: string;
  icon: React.ReactNode;
  title: string;
  shortDescription: string;
  index?: number;
}

export default function ExpertiseCard({
  id,
  icon,
  title,
  shortDescription,
  index = 0,
}: ExpertiseCardProps) {
  const reduced = useReducedMotion();

  const cardClass =
    "group border border-gray-200 bg-white p-6 md:p-8 rounded-sm shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300";

  if (reduced) {
    return (
      <div className={cardClass}>
        <CardContent id={id} icon={icon} title={title} shortDescription={shortDescription} />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
      className={cardClass}
    >
      <CardContent id={id} icon={icon} title={title} shortDescription={shortDescription} />
    </motion.div>
  );
}

/** Contenu interne de la carte, partagé entre version animée et statique */
function CardContent({
  id,
  icon,
  title,
  shortDescription,
}: Omit<ExpertiseCardProps, "index">) {
  return (
    <>
      {/* Icône */}
      <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-brand-50 text-brand-700 mb-5 group-hover:bg-brand-800 group-hover:text-white transition-colors duration-300">
        {icon}
      </div>

      {/* Titre */}
      <h3 className="text-xl font-heading font-semibold text-black mb-3">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed mb-5">{shortDescription}</p>

      {/* Lien avec flèche animée */}
      <Link
        href={`/services#${id}`}
        className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-signature-800 transition-colors group/link"
      >
        En savoir plus
        <span className="sr-only"> sur {title}</span>
        <ArrowUpRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
      </Link>
    </>
  );
}
