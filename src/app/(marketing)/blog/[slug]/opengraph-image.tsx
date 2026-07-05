import { ImageResponse } from "next/og";
import { getBlogPostBySlug } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  const category = post?.frontmatter.category ?? "Article";
  const title = post?.frontmatter.title ?? "Article";
  const date = post?.frontmatter.date
    ? new Date(post.frontmatter.date).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
  const author = post?.frontmatter.author ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "80px 100px",
          background: "linear-gradient(160deg, #0B1120 0%, #111A30 50%, #1E2A3E 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Cercles décoratifs — rappel du hero */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "440px",
            height: "440px",
            borderRadius: "50%",
            border: "2px solid rgba(30, 42, 62, 0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "70px",
            right: "70px",
            width: "260px",
            height: "260px",
            borderRadius: "50%",
            border: "1px solid rgba(30, 42, 62, 0.3)",
          }}
        />

        {/* Barre verte */}
        <div
          style={{
            position: "absolute",
            top: "0",
            left: "0",
            width: "100%",
            height: "4px",
            background: "#1D7E52",
          }}
        />

        {/* Catégorie */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              fontSize: "16px",
              color: "#1D7E52",
              fontWeight: "600",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              border: "1px solid rgba(29, 126, 82, 0.4)",
              padding: "6px 16px",
              borderRadius: "2px",
            }}
          >
            {category}
          </div>
          {date && (
            <span style={{ fontSize: "16px", color: "#8A9AB5" }}>{date}</span>
          )}
        </div>

        {/* Titre */}
        <div
          style={{
            fontSize: "48px",
            fontWeight: "700",
            color: "#FFFFFF",
            lineHeight: "1.15",
            letterSpacing: "-0.02em",
            maxWidth: "85%",
            marginBottom: "32px",
          }}
        >
          {title}
        </div>

        {/* Auteur */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "18px",
            color: "#8A9AB5",
          }}
        >
          <span>{author}</span>
        </div>

        {/* Logo / nom en bas à droite */}
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            right: "100px",
            fontSize: "16px",
            color: "#5A6E8E",
            letterSpacing: "0.06em",
          }}
        >
          Jean-Marc Kouassi — Consulting
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
