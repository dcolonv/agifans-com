import { ImageResponse } from "next/og";
import { lanes } from "@/data/lanes";
import { site } from "@/site.config";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STAR = "M16 7.6L18.23 12.93L23.99 13.4L19.61 17.17L20.94 22.8L16 19.8L11.06 22.8L12.39 17.17L8.01 13.4L13.77 12.93Z";

/** The share image used for every page. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf7f2",
          color: "#1b1815",
          padding: "64px 72px",
          borderTop: "14px solid #1b1815",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg width="120" height="120" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="14.8" fill="none" stroke="#b93814" strokeWidth="1.6" />
            <circle cx="16" cy="16" r="12.3" fill="#b93814" />
            <path d={STAR} fill="#faf7f2" />
          </svg>
          <div style={{ display: "flex", marginLeft: 32, fontSize: 124, fontWeight: 700, letterSpacing: -4 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 600, letterSpacing: -1 }}>{site.tagline}</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 30, color: "#5f574e" }}>
            AI and LLM news from the labs, the press and open source. Refreshed hourly.
          </div>
          <div style={{ display: "flex", marginTop: 40, borderTop: "2px solid #e3dcd1", paddingTop: 26 }}>
            {lanes.map((lane) => (
              <div
                key={lane.id}
                style={{
                  display: "flex",
                  marginRight: 14,
                  padding: "8px 20px",
                  border: "2px solid #1b1815",
                  borderRadius: 999,
                  fontSize: 24,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                {lane.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
