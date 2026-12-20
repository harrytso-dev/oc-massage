import { ImageResponse } from "next/og";
import config from "@/config";

export const alt = config.business.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: config.theme.primary,
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 1000,
          }}
        >
          {config.business.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 34,
            color: "rgba(255,255,255,0.85)",
            maxWidth: 900,
          }}
        >
          {config.business.tagline}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            width: 64,
            height: 6,
            background: config.theme.accent,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
