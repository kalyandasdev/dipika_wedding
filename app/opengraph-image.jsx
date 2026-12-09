import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Dipika Das - Wedding Invitation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #2c0509 0%, #5c0d14 35%, #3a0a1f 65%, #1c0407 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            border: "2px solid #c9a227",
            borderRadius: 12,
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 84,
            height: 84,
            borderRadius: "50%",
            border: "2px solid #e4c874",
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#e4c874",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 30,
            letterSpacing: 10,
            color: "#e4c874",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          Wedding Invitation
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 108,
            color: "#f3e3c3",
            fontWeight: 600,
            marginBottom: 26,
          }}
        >
          Dipika Das
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: 26,
          }}
        >
          <div style={{ width: 90, height: 2, background: "#c9a227" }} />
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#e4c874",
              margin: "0 16px",
            }}
          />
          <div style={{ width: 90, height: 2, background: "#c9a227" }} />
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#fbf3e3",
            opacity: 0.85,
          }}
        >
          Monday, 1st February 2027
        </div>
      </div>
    ),
    { ...size }
  );
}
