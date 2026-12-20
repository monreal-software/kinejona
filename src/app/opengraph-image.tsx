import { ImageResponse } from "next/og";

export const alt = "Jonathan Molina Núñez - Kinesiólogo Deportivo en Rancagua";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "18px",
            background: "linear-gradient(135deg, #06b6d4, #22c55e)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "30px",
            fontWeight: 700,
            marginBottom: "36px",
          }}
        >
          JM
        </div>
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
        <div
          style={{
            fontSize: "30px",
            fontWeight: 500,
            color: "#06b6d4",
            textAlign: "center",
            marginBottom: "24px",
          }}
        >
          Kinesiólogo Deportivo en Rancagua
        </div>
        <div
          style={{
            fontSize: "22px",
            color: "rgba(255, 255, 255, 0.78)",
            textAlign: "center",
            maxWidth: "820px",
          }}
        >
          Atención en box y a domicilio · Rancagua y alrededores
        </div>
      </div>
    ),
    { ...size }
  );
}
