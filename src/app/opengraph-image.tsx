import { ImageResponse } from "next/og";

export const alt = "Al-Amin Export Ltd — Sweaters that inspire. Since 2002.";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(115deg, #1E3A2F 25%, #513020 65%, #1E3A2F 135%)",
          color: "#FFFDF2",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 6,
            color: "#C5A253",
            fontFamily: "Arial, sans-serif",
            fontWeight: 700,
          }}
        >
          SWEATER MANUFACTURER · EST. 2002
        </div>
        <div style={{ fontSize: 92, lineHeight: 1.05, marginTop: 24 }}>
          Sweaters that inspire.
        </div>
        <div
          style={{
            fontSize: 30,
            marginTop: 28,
            color: "#F3EDE2",
            fontFamily: "Arial, sans-serif",
            maxWidth: 820,
            lineHeight: 1.4,
          }}
        >
          Fully-fashioned knitwear from Bangladesh — Shima Seiki, 5–14GG,
          MOQ 300 per colour.
        </div>
        <div
          style={{
            marginTop: 48,
            display: "flex",
            gap: 10,
          }}
        >
          {["#EDE3CE", "#C96F2B", "#8A9B7C", "#0F766E", "#C5A253"].map((c) => (
            <div key={c} style={{ width: 16, height: 64, background: c }} />
          ))}
          <div
            style={{
              marginLeft: 24,
              fontSize: 24,
              letterSpacing: 3,
              alignSelf: "center",
              fontFamily: "Arial, sans-serif",
              fontWeight: 700,
            }}
          >
            AL-AMIN EXPORT
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
