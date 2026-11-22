import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const BLADE = "M16 16C14.7 7.6 19.6 1.8 24.9 5.4 28 7.8 23.2 14.3 16 16Z";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#b93814" }}>
        <svg width="150" height="150" viewBox="0 0 32 32">
          <path d={BLADE} fill="#faf7f2" />
          <path d={BLADE} fill="#faf7f2" transform="rotate(120 16 16)" />
          <path d={BLADE} fill="#faf7f2" transform="rotate(240 16 16)" />
          <circle cx="16" cy="16" r="2.6" fill="#b93814" stroke="#faf7f2" strokeWidth="1.4" />
        </svg>
      </div>
    ),
    size,
  );
}
