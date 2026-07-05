"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  contactFormSchema,
  type ContactFormData,
} from "@/lib/validations";
import { ToastContainer, useToast } from "@/components/shared/toast";

const SUBJECTS = [
  { value: "Audit financier", label: "Audit financier" },
  { value: "Expertise comptable", label: "Expertise comptable" },
  { value: "Business development", label: "Business development" },
  { value: "Conseil stratégique", label: "Conseil stratégique" },
  { value: "Formation", label: "Formation" },
  { value: "Autre", label: "Autre" },
];

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const { toast, showToast, dismissToast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
    defaultValues: {
      subject: "Audit financier",
    },
  });

  const messageValue = watch("message") ?? "";

  async function onSubmit(data: ContactFormData) {
    setFormState("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "Une erreur est survenue.");
      }

      setFormState("success");
      reset();
      showToast({
        variant: "success",
        title: "Message envoyé avec succès",
        message:
          "Merci pour votre message. Je vous répondrai dans les 48 heures ouvrées.",
      });

      // Reset to idle after 6 seconds
      setTimeout(() => setFormState("idle"), 6000);
    } catch (error) {
      setFormState("error");
      const msg =
        error instanceof Error
          ? error.message
          : "Une erreur inattendue est survenue. Veuillez réessayer.";
      setErrorMessage(msg);
      showToast({
        variant: "error",
        title: "Erreur lors de l'envoi",
        message: msg,
      });
    }
  }

  if (formState === "success") {
    return (
      <>
        <div className="text-center py-12 px-6 bg-green-50 border border-green-200 rounded-sm">
          <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-xl font-heading font-semibold text-green-900 mb-2">
            Message envoyé avec succès&nbsp;!
          </h3>
          <p className="text-green-700">
            Merci pour votre message. Je vous répondrai dans les 48 heures
            ouvrées.
          </p>
        </div>
        <ToastContainer toast={toast} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <>
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Error banner */}
      {formState === "error" && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-sm text-red-800">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p className="text-sm">{errorMessage}</p>
        </div>
      )}

      {/* Name row */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">
            Prénom <span className="text-red-500">*</span>
          </Label>
          <Input
            id="firstName"
            placeholder="Votre prénom"
            autoComplete="given-name"
            {...register("firstName")}
            aria-invalid={!!errors.firstName}
            className="rounded-sm"
          />
          {errors.firstName && (
            <p className="text-sm text-red-600">{errors.firstName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastName">
            Nom <span className="text-red-500">*</span>
          </Label>
          <Input
            id="lastName"
            placeholder="Votre nom"
            autoComplete="family-name"
            {...register("lastName")}
            aria-invalid={!!errors.lastName}
            className="rounded-sm"
          />
          {errors.lastName && (
            <p className="text-sm text-red-600">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">
          Email <span className="text-red-500">*</span>
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="vous@exemple.com"
          autoComplete="email"
          {...register("email")}
          aria-invalid={!!errors.email}
          className="rounded-sm"
        />
        {errors.email && (
          <p className="text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      {/* Phone + Company row */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Téléphone</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+225 00 00 00 00 00"
            autoComplete="tel"
            {...register("phone")}
            aria-invalid={!!errors.phone}
            className="rounded-sm"
          />
          {errors.phone && (
            <p className="text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company">Entreprise</Label>
          <Input
            id="company"
            placeholder="Nom de votre entreprise"
            autoComplete="organization"
            {...register("company")}
            aria-invalid={!!errors.company}
            className="rounded-sm"
          />
          {errors.company && (
            <p className="text-sm text-red-600">{errors.company.message}</p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div className="space-y-2">
        <Label htmlFor="subject">
          Objet <span className="text-red-500">*</span>
        </Label>
        <Select
          onValueChange={(value) =>
            value && setValue("subject", value, { shouldValidate: true })
          }
          defaultValue="Audit financier"
        >
          <SelectTrigger id="subject" className="rounded-sm">
            <SelectValue placeholder="Sélectionnez un objet" />
          </SelectTrigger>
          <SelectContent>
            {SUBJECTS.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.subject && (
          <p className="text-sm text-red-600">{errors.subject.message}</p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message">
          Message <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Décrivez votre projet, vos besoins, ou toute question que vous souhaiteriez me poser..."
          {...register("message")}
          aria-invalid={!!errors.message}
          className="rounded-sm resize-y"
        />
        <div className="flex items-center justify-between mt-1">
          {errors.message ? (
            <p className="text-sm text-red-600">{errors.message.message}</p>
          ) : (
            <span />
          )}
          <span className="text-xs text-gray-400 tabular-nums">
            {messageValue.length}/5000
          </span>
        </div>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={formState === "loading"}
        className="w-full sm:w-auto bg-brand-800 hover:bg-brand-900 text-white font-medium px-8 py-6 text-base rounded-sm disabled:opacity-70"
      >
        {formState === "loading" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          "Envoyer le message"
        )}
      </Button>
    </form>

    {/* Toast notification */}
    <ToastContainer toast={toast} onDismiss={dismissToast} />
    </>
  );
}
