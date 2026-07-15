import { ImageResponse } from "next/og";

export const alt = "Jonathan Molina Núñez — Kinesiólogo en Rancagua";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/jpeg";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0f2b46 0%, #0a1f33 50%, #1a4070 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "rgba(6, 182, 212, 0.15)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            left: "-80px",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "rgba(34, 197, 94, 0.1)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #06b6d4, #22c55e)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            JM
          </div>
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: "56px",
            fontWeight: 700,
            color: "white",
            textAlign: "center",
            lineHeight: 1.1,
            marginBottom: "16px",
          }}
        >
          Jonathan Molina Núñez
        </div>

        {/* Role */}
        <div
          style={{
            fontSize: "28px",
            fontWeight: 500,
            color: "#06b6d4",
            textAlign: "center",
            marginBottom: "24px",
          }}
        >
          Kinesiólogo Deportivo en Rancagua
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: "20px",
            color: "rgba(255, 255, 255, 0.7)",
            textAlign: "center",
            maxWidth: "800px",
          }}
        >
          Recupera tu movimiento. Recupera tu calidad de vida.
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
