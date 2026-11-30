import { ImageResponse } from "next/og";

export const alt = "Founding Growth for Replicas | Alex Job A.";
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
          backgroundColor: "#0d0d0d",
          color: "#ededed",
          padding: "56px 64px",
          border: "1px solid #222222",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 16,
                height: 16,
                backgroundColor: "#3eeba3",
                marginRight: 14,
              }}
            />
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#3eeba3",
                textTransform: "uppercase",
              }}
            >
              ALEX JOB A. × REPLICAS
            </span>
          </div>
          <span
            style={{
              fontSize: 16,
              color: "#a3a3a3",
              border: "1px solid #2b2d2c",
              padding: "6px 14px",
              borderRadius: 4,
            }}
          >
            FOUNDING GROWTH SPRINT
          </span>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#ffffff",
              marginBottom: 20,
            }}
          >
            An unprompted growth sprint for Replicas
          </div>
          <div
            style={{
              fontSize: 25,
              lineHeight: 1.45,
              color: "#a3a3a3",
            }}
          >
            30-prompt AI search audit, Jules + Antigravity (agy) &amp; YAML Env-as-Code migration, Android + RCS Manager texting, and Dec 7 Trading Day 60 distribution.
          </div>
        </div>

        {/* Bottom metric strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #262626",
            paddingTop: 28,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginRight: 44,
              }}
            >
              <span style={{ fontSize: 14, color: "#737373", textTransform: "uppercase" }}>
                Google Live
              </span>
              <span style={{ fontSize: 26, fontWeight: 700, color: "#ffffff" }}>
                7 / 30 text
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginRight: 44,
              }}
            >
              <span style={{ fontSize: 14, color: "#737373", textTransform: "uppercase" }}>
                Claude &amp; GPT
              </span>
              <span style={{ fontSize: 26, fontWeight: 700, color: "#fb7185" }}>
                0 / 18 slots
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span style={{ fontSize: 14, color: "#737373", textTransform: "uppercase" }}>
                Windows
              </span>
              <span style={{ fontSize: 26, fontWeight: 700, color: "#3eeba3" }}>
                Dec 7 &amp; Dec 31
              </span>
            </div>
          </div>
          <span style={{ fontSize: 18, color: "#3eeba3", fontWeight: 600 }}>
            replicas.dev
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
