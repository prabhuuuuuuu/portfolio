import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 600,
};

export const contentType = "image/png";

const ACCENT = "#34d399";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "48px",
          background: "#0a0a0a",
          color: "#ededed",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "16px",
            background: "#111111",
            padding: "44px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: ACCENT,
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              <div style={{ width: 9, height: 9, borderRadius: "50%", background: ACCENT }} />
              CTO @ Sentrix Robotics · Physical AI Researcher
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 62,
                fontWeight: 600,
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
              }}
            >
              <span>Pranav Prashant Shewale</span>
            </div>
            <div style={{ maxWidth: 820, color: "#888888", fontSize: 25, lineHeight: 1.48 }}>
              Building tactile UMIs, edge-compute robotics hardware, and visuotactile-action policies for dexterous manipulation.
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            {["Work", "Research", "Projects", "Education"].map((item) => (
              <div
                key={item}
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "#161616",
                  borderRadius: "6px",
                  padding: "8px 14px",
                  fontSize: 18,
                  color: "#d4d4d4",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
