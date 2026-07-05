"use client";

import { motion } from "framer-motion";
import { ArrowRight, User } from "lucide-react";
import LinkButton from "@/components/ui/link-button";
import { CONSULTANT_INFO } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
      {/* Fond : dégradé subtil + élément géométrique */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-brand-50/30" />

      {/* Élément graphique discret en arrière-plan */}
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
        <div className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full border border-brand-100/40" />
        <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] rounded-full border border-brand-100/30" />
        {/* Fine ligne diagonale décorative */}
        <div className="absolute top-[30%] right-[15%] w-px h-32 bg-gradient-to-b from-transparent via-brand-200/40 to-transparent rotate-12" />
        <div className="absolute top-[35%] right-[18%] w-px h-24 bg-gradient-to-b from-transparent via-brand-200/30 to-transparent rotate-12" />
      </div>

      {/* Zone photo placeholder — avec ombre portée */}
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:flex items-center justify-center">
        <div className="relative">
          {/* Ombre portée derrière le cadre */}
          <div className="absolute inset-0 bg-brand-800/5 blur-3xl rounded-full translate-x-4 translate-y-4" />
          {/* Cadre photo */}
          <div className="relative w-[380px] h-[420px] border border-gray-200 bg-gray-50/80 rounded-sm flex items-center justify-center shadow-behind">
            {/* TODO: remplacer par la photo professionnelle du consultant */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-sm bg-brand-50 flex items-center justify-center">
                <User className="h-10 w-10 text-brand-300" />
              </div>
              <span className="text-xs text-gray-400 font-medium tracking-wide uppercase">
                Photo professionnelle
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            className="text-gray-600 font-semibold text-sm md:text-base uppercase tracking-[0.12em] mb-4"
          >
            Audit, Expertise Comptable &amp; Business Development
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-black leading-tight tracking-tight mb-6"
          >
            Structurer et{" "}
            <span className="text-signature-800">développer</span>{" "}
            votre entreprise
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed mb-8"
          >
            Consultant senior basé à Abidjan, j&apos;accompagne les PME, groupes
            et institutions dans leurs projets d&apos;audit, de structuration
            financière et de développement commercial en Afrique de l&apos;Ouest
            et à l&apos;international.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <LinkButton
              href="/contact"
              variant="primary"
              size="lg"
              className="px-8 py-3.5 hover:scale-[1.02] transition-transform"
            >
              Échanger sur votre projet
              <ArrowRight className="ml-2 h-4 w-4" />
            </LinkButton>
            <LinkButton
              href="/services"
              variant="outline"
              size="lg"
              className="px-8 py-3.5 hover:scale-[1.02] transition-transform"
            >
              Découvrir mes services
            </LinkButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
