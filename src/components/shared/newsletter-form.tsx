"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { newsletterSchema, type NewsletterData } from "@/lib/validations";
import { cn } from "@/lib/utils";

/* ─── NewsletterForm ─── */
type NewsletterFormProps = {
  className?: string;
};

type FormState = "idle" | "loading" | "success" | "error";

/**
 * Formulaire d'inscription à la newsletter.
 * Style corporate : champ email avec icône, bouton navy, feedback visuel.
 *
 * États gérés : idle, loading, success ("Merci !"), error.
 */
export function NewsletterForm({ className }: NewsletterFormProps) {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterData) => {
    setFormState("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error ?? "Une erreur est survenue.");
      }

      setFormState("success");
      reset();
    } catch (error) {
      setFormState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue. Veuillez réessayer."
      );
    }
  };

  return (
    <div className={cn("w-full max-w-md", className)}>
      {/* ─── État succès ─── */}
      {formState === "success" && (
        <div className="flex items-center gap-2 rounded-sm border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          <CheckCircle className="size-4 shrink-0 text-green-600" />
          <span>Merci ! Vous êtes bien inscrit(e) à la newsletter.</span>
        </div>
      )}

      {/* ─── Formulaire ─── */}
      {formState !== "success" && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-3 sm:flex-row"
          noValidate
        >
          <div className="relative flex-1">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Votre adresse email"
              disabled={formState === "loading"}
              {...register("email")}
              className={cn(
                "h-10 w-full rounded-sm border border-gray-300 bg-white pl-10 pr-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors",
                "focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-600/20",
                "disabled:cursor-not-allowed disabled:opacity-50",
                errors.email && "border-red-400 focus:border-red-400 focus:ring-red-400/20"
              )}
              aria-label="Adresse email pour la newsletter"
            />
          </div>

          <button
            type="submit"
            disabled={formState === "loading"}
            className={cn(
              "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-sm bg-brand-800 px-5 text-sm font-medium text-white transition-colors",
              "hover:bg-brand-900",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2",
              "disabled:cursor-not-allowed disabled:opacity-70"
            )}
          >
            {formState === "loading" ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>Inscription...</span>
              </>
            ) : (
              "S'inscrire"
            )}
          </button>
        </form>
      )}

      {/* ─── Message d'erreur de validation ─── */}
      {errors.email && (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-red-600">
          <AlertCircle className="size-3.5 shrink-0" />
          {errors.email.message}
        </p>
      )}

      {/* ─── Message d'erreur serveur ─── */}
      {formState === "error" && errorMessage && (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-red-600">
          <AlertCircle className="size-3.5 shrink-0" />
          {errorMessage}
        </p>
      )}

      {/* ─── Texte de confidentialité ─── */}
      <p className="mt-2 text-xs text-gray-400">
        Pas de spam. Vous pouvez vous désinscrire à tout moment. Consultez notre{" "}
        <a
          href="/confidentialite"
          className="underline underline-offset-2 hover:text-gray-600"
        >
          politique de confidentialité
        </a>
        .
      </p>
    </div>
  );
}
