import { ImageResponse } from "next/og";

export const alt =
  "East Coast Electronics & Data (ECED Inc.) — AS9120B / ISO 9001:2015 Military & Aerospace Electronic Components Distributor";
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
          background:
            "linear-gradient(135deg, #071424 0%, #0B1D33 52%, #003A70 100%)",
          color: "#FFFFFF",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Accent Strip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "linear-gradient(90deg, #00529B 0%, #0284C7 65%, #38BDF8 100%)",
            display: "flex",
          }}
        />

        {/* Header Row: Brand Monogram + Compliance Badges */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 12,
                backgroundColor: "#00529B",
                border: "2px solid #38BDF8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              EC
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  color: "#FFFFFF",
                }}
              >
                ECED INC.
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  color: "#7DD3FC",
                }}
              >
                BRODHEADSVILLE, PA &middot; EST. 1993
              </span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 18px",
                borderRadius: 999,
                backgroundColor: "rgba(0, 82, 155, 0.55)",
                border: "1px solid rgba(125, 211, 252, 0.45)",
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: "#E0F2FE",
              }}
            >
              AS9120B / ISO 9001:2015
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 18px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.22)",
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: "#FFFFFF",
              }}
            >
              WOMAN-OWNED (WOSB)
            </div>
          </div>
        </div>

        {/* Main Title Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            maxWidth: 1020,
          }}
        >
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
              display: "flex",
            }}
          >
            East Coast Electronics &amp; Data
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 500,
              lineHeight: 1.38,
              color: "#CBD5E1",
              display: "flex",
            }}
          >
            Certified Distributor of Military, Aerospace &amp; Commercial Electronic
            Components, D38999 Connectors, and M22759 / M27500 / BMS13 Wire &amp; Cable
          </div>
        </div>

        {/* Bottom Telemetry Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "stretch",
            justifyContent: "space-between",
            gap: 16,
            width: "100%",
          }}
        >
          {[
            { value: "37+", label: "KEY MANUFACTURERS" },
            { value: "33+", label: "MIL-SPEC STANDARDS" },
            { value: "21", label: "PRODUCT CATEGORIES" },
            { value: "570-992-1111", label: "WWW.ECEDINC.COM" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "18px 22px",
                borderRadius: 12,
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(148, 163, 184, 0.25)",
              }}
            >
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  letterSpacing: "-0.01em",
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  marginTop: 4,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.09em",
                  color: "#7DD3FC",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
