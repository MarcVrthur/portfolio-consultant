import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations";
import { subscribeToNewsletter } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Adresse email invalide.",
        },
        { status: 400 }
      );
    }

    const result = await subscribeToNewsletter(parsed.data.email);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error:
            result.error ??
            "Une erreur est survenue lors de l'inscription.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Inscription à la newsletter réussie.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Une erreur inattendue est survenue." },
      { status: 500 }
    );
  }
}
