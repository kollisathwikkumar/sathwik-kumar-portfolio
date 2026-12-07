import { ImageResponse } from "next/og";

export const dynamic = "force-static";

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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0038FF",
          padding: "64px 72px",
          color: "#FFFFFF",
          border: "8px solid #001A99",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 18,
              letterSpacing: "0.14em",
              color: "#CCFF00",
              fontFamily: "monospace",
              fontWeight: 700,
            }}
          >
            <span>AI SYSTEMS &amp; BACKEND ENGINEER</span>
          </div>
          <div
            style={{
              fontSize: 18,
              color: "rgba(255,255,255,0.8)",
              fontFamily: "monospace",
            }}
          >
            SKK // PORTFOLIO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: "#CCFF00",
            }}
          >
            KOLLI SATHWIK KUMAR
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#FFFFFF",
              maxWidth: "900px",
              lineHeight: 1.38,
            }}
          >
            Agentic AI Systems, Retrieval Pipelines &amp; Reliable Backend Architectures.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: "24px",
            fontSize: 18,
            color: "rgba(255,255,255,0.88)",
            fontFamily: "monospace",
          }}
        >
          <span>NASSCOM AGENTIC AI HACKATHON 2026 • 1ST RUNNER-UP</span>
          <span style={{ color: "#CCFF00" }}>github.com/kollisathwikkumar</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
