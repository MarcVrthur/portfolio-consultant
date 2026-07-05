/* ─── Service d'envoi d'email (placeholder — à configurer) ─── */
import type { ContactFormData } from "./validations";

/**
 * Envoie un email de contact.
 *
 * TODO: Configurer Resend (https://resend.com) ou Nodemailer avec les
 * variables d'environnement suivantes :
 *   - RESEND_API_KEY (si Resend)
 *   - SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASS (si Nodemailer)
 *
 * Exemple d'intégration Resend :
 *
 *   import { Resend } from 'resend';
 *   const resend = new Resend(process.env.RESEND_API_KEY);
 *   await resend.emails.send({
 *     from: 'contact@votredomaine.com',
 *     to: process.env.CONTACT_EMAIL!,
 *     subject: `Nouveau message de ${data.firstName} ${data.lastName}`,
 *     html: `<p>...</p>`,
 *   });
 */
export async function sendContactEmail(
  data: ContactFormData
): Promise<{ success: boolean; error?: string }> {
  // En développement ou si l'email n'est pas configuré, on log le message
  if (
    process.env.NODE_ENV === "development" ||
    !process.env.RESEND_API_KEY
  ) {
    console.log("─── [DEV] Email de contact simulé ───");
    console.log(`De : ${data.firstName} ${data.lastName} (${data.email})`);
    console.log(`Téléphone : ${data.phone ?? "Non renseigné"}`);
    console.log(`Entreprise : ${data.company ?? "Non renseignée"}`);
    console.log(`Objet : ${data.subject}`);
    console.log(`Message :\n${data.message}`);
    console.log("─────────────────────────────────────────");
    return {
      success: true,
      error: "Mode développement : email non envoyé (voir console)",
    };
  }

  try {
    // TODO: Remplacer par l'appel réel à Resend ou Nodemailer
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({ ... });

    // Placeholder : simule un délai réseau
    await new Promise((resolve) => setTimeout(resolve, 500));

    return { success: true };
  } catch (error) {
    console.error("Erreur lors de l'envoi de l'email :", error);
    return {
      success: false,
      error:
        "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement par email.",
    };
  }
}

/**
 * Inscription à la newsletter.
 *
 * TODO: Configurer un service de newsletter (Brevo, Mailchimp, etc.).
 * Variables d'environnement :
 *   - BREVO_API_KEY
 *   - NEWSLETTER_LIST_ID
 */
export async function subscribeToNewsletter(
  email: string
): Promise<{ success: boolean; error?: string }> {
  if (
    process.env.NODE_ENV === "development" ||
    !process.env.BREVO_API_KEY
  ) {
    console.log(`─── [DEV] Inscription newsletter simulée : ${email} ───`);
    return {
      success: true,
      error: "Mode développement : inscription simulée",
    };
  }

  try {
    // TODO: Remplacer par l'appel réel au service de newsletter
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true };
  } catch (error) {
    console.error("Erreur lors de l'inscription newsletter :", error);
    return {
      success: false,
      error:
        "Une erreur est survenue lors de l'inscription. Veuillez réessayer.",
    };
  }
}
