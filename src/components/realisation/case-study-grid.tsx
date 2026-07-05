"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import CaseStudyCard from "./case-study-card";
import { CASE_STUDIES, SECTORS } from "@/lib/constants";

export default function CaseStudyGrid() {
  const [activeSector, setActiveSector] = useState<string>("Tous");
  const [openId, setOpenId] = useState<string | null>(null);

  const sectors = ["Tous", ...SECTORS] as string[];

  const filteredStudies = useMemo(() => {
    if (activeSector === "Tous") return CASE_STUDIES;
    return CASE_STUDIES.filter((cs) => cs.sector === activeSector);
  }, [activeSector]);

  function handleToggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div>
      {/* Sector filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {sectors.map((sector) => (
          <Button
            key={sector}
            variant={activeSector === sector ? "default" : "outline"}
            size="sm"
            onClick={() => {
              setActiveSector(sector);
              setOpenId(null);
            }}
            className={`rounded-sm text-xs md:text-sm font-medium transition-colors ${
              activeSector === sector
                ? "bg-brand-800 text-white hover:bg-brand-900"
                : "border-gray-200 text-gray-600 hover:text-gray-700 hover:border-brand-200"
            }`}
          >
            {sector}
          </Button>
        ))}
      </div>

      {/* Grid */}
      {filteredStudies.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredStudies.map((study) => (
            <CaseStudyCard
              key={study.id}
              caseStudy={study}
              isOpen={openId === study.id}
              onToggle={() => handleToggle(study.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">
            Aucune réalisation dans ce secteur pour le moment.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Contactez-moi pour discuter de votre projet.
          </p>
        </div>
      )}
    </div>
  );
}
