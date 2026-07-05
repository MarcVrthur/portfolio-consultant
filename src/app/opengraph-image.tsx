import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Jean-Marc Kouassi — Audit Financier, Expertise Comptable & Business Development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 100px",
          background: "linear-gradient(135deg, #0B1120 0%, #111A30 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Cercle décoratif 1 */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-120px",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            border: "2px solid rgba(30, 42, 62, 0.6)",
          }}
        />

        {/* Cercle décoratif 2 */}
        <div
          style={{
            position: "absolute",
            top: "60px",
            right: "60px",
            width: "320px",
            height: "320px",
            borderRadius: "50%",
            border: "1px solid rgba(30, 42, 62, 0.35)",
          }}
        />

        {/* Fine ligne diagonale décorative */}
        <div
          style={{
            position: "absolute",
            top: "30%",
            right: "18%",
            width: "1px",
            height: "140px",
            background:
              "linear-gradient(to bottom, transparent, rgba(138, 154, 181, 0.3), transparent)",
            transform: "rotate(12deg)",
          }}
        />

        {/* Barre verte signature en haut */}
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

        {/* Nom */}
        <div
          style={{
            fontSize: "68px",
            fontWeight: "700",
            color: "#FFFFFF",
            lineHeight: "1.05",
            marginBottom: "20px",
            letterSpacing: "-0.02em",
            maxWidth: "75%",
          }}
        >
          Jean-Marc Kouassi
        </div>

        {/* Baseline */}
        <div
          style={{
            fontSize: "26px",
            color: "#D0D7E3",
            lineHeight: "1.4",
            marginBottom: "48px",
            maxWidth: "65%",
            fontWeight: "400",
          }}
        >
          Audit, Expertise Comptable &amp; Business Development
        </div>

        {/* Ligne de pied */}
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            left: "100px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "1px",
              background: "#1D7E52",
            }}
          />
          <span
            style={{
              fontSize: "18px",
              color: "#8A9AB5",
              letterSpacing: "0.12em",
              fontWeight: "500",
              textTransform: "uppercase",
            }}
          >
            Consultant Senior — Afrique de l&apos;Ouest
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
