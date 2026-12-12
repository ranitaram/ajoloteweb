import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Ajoloteweb — Que te encuentren en Google y te escriban por WhatsApp";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const purple = "#2E1F5E";
const lila = "#F6F2FC";
const rosa = "#F4A8C7";
const aqua = "#36C6C5";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #2E1F5E 0%, #2E1F5E 58%, #36C6C5 100%)",
          color: lila,
          padding: 64,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: rosa,
              color: purple,
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ fontSize: 38, fontWeight: 700 }}>Ajoloteweb</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 1000,
            }}
          >
            Que te encuentren en Google y te escriban por WhatsApp
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#D6F4F3",
            }}
          >
            Perfil, reseñas, WhatsApp y página web · Tepic, Nayarit
          </div>
        </div>

        <div
          style={{
            display: "flex",
            height: 12,
            width: "100%",
            borderRadius: 99,
            background: `linear-gradient(90deg, ${rosa}, ${aqua})`,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
