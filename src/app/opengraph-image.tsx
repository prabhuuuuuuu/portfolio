import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const ACCENT = "#34d399";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "56px",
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
            padding: "52px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                color: ACCENT,
                fontSize: 20,
                fontWeight: 500,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: ACCENT }} />
              Building Physical AI @ Sentrix Robotics
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 68,
                fontWeight: 600,
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
              }}
            >
              <span>Pranav Prashant Shewale</span>
            </div>
            <div style={{ maxWidth: 860, color: "#888888", fontSize: 26, lineHeight: 1.48 }}>
              Tactile Universal Manipulation Interfaces (UMIs), edge-compute robotics hardware, and visuotactile-action policies for dexterous manipulation.
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: "10px" }}>
              {["Physical AI", "Tactile UMIs", "Neo-VTLA", "Jetson Orin NX"].map((item) => (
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
            <div style={{ display: "flex", color: "#666666", fontSize: 18 }}>
              VIT Chennai · CAIR IIT Mandi
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
