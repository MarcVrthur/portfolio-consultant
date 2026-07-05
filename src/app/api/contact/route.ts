import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { sendContactEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validation Zod
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Données invalides. Veuillez vérifier les champs du formulaire.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Envoi de l'email
    const result = await sendContactEmail(parsed.data);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error:
            result.error ??
            "Une erreur est survenue lors de l'envoi. Veuillez réessayer.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Votre message a été envoyé avec succès.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Une erreur inattendue est survenue.",
      },
      { status: 500 }
    );
  }
}
