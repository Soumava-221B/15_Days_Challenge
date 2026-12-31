import { ImageResponse } from "next/og";
import { profile } from "@/contents/profile";

export const alt = `${profile.name}, ${profile.role.toLowerCase()}`;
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
          justifyContent: "flex-end",
          padding: 80,
          background: "#f5c445",
          color: "#0d2440",
        }}
      >
        <div style={{ fontSize: 112, letterSpacing: -4, lineHeight: 1 }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 44, marginTop: 32, maxWidth: 900, lineHeight: 1.3 }}>
          {profile.statement}
        </div>
      </div>
    ),
    size
  );
}
