import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#0B0B0F",
          color: "#F5F1E8",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: "4px solid #C9A24A",
            boxShadow: "0 0 30px #C9A24A80",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "#5A1E2B",
            }}
          />
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.1,
            textAlign: "center",
            background: "linear-gradient(135deg, #5A1E2B 0%, #C9A24A 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ marginTop: 16, fontSize: 24, color: "#C9A24A" }}>
          {siteConfig.title}
        </div>
        <div style={{ marginTop: 12, fontSize: 18, color: "#94a3b8" }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

export default GET;
