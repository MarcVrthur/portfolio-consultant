/* ─── Schémas de validation Zod ─── */
import { z } from "zod";

export const contactFormSchema = z.object({
  firstName: z
    .string()
    .min(2, "Le prénom doit contenir au moins 2 caractères")
    .max(50, "Le prénom ne peut pas dépasser 50 caractères"),
  lastName: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(50, "Le nom ne peut pas dépasser 50 caractères"),
  email: z
    .string()
    .email("Veuillez entrer une adresse email valide"),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^[+]?[\d\s()-]{8,20}$/.test(val),
      "Format de téléphone invalide"
    ),
  company: z
    .string()
    .max(100, "Le nom de l'entreprise ne peut pas dépasser 100 caractères")
    .optional(),
  subject: z
    .string()
    .min(1, "Veuillez sélectionner un objet")
    .refine(
      (val) =>
        [
          "Audit financier",
          "Expertise comptable",
          "Business development",
          "Conseil stratégique",
          "Formation",
          "Autre",
        ].includes(val),
      "Objet invalide"
    ),
  message: z
    .string()
    .min(10, "Le message doit contenir au moins 10 caractères")
    .max(5000, "Le message ne peut pas dépasser 5000 caractères"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .email("Veuillez entrer une adresse email valide"),
});

export type NewsletterData = z.infer<typeof newsletterSchema>;
