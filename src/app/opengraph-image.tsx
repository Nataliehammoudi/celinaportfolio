import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, Marketing & Theatre`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "50%", padding: 56, background: "#2B3DFF", color: "#D6FF3B" }}>
          <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase" }}>Marketing</div>
          <div style={{ fontSize: 92, fontWeight: 900, lineHeight: 0.9, textTransform: "uppercase" }}>Some stories get pitched.</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "50%", padding: 56, background: "#4A0E17", color: "#F1E4CB" }}>
          <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#C9A45C" }}>Theatre</div>
          <div style={{ fontSize: 84, fontStyle: "italic", lineHeight: 0.95 }}>Others get performed.</div>
          <div style={{ fontSize: 28, color: "#C9A45C" }}>{site.name}</div>
        </div>
      </div>
    ),
    size,
  );
}
