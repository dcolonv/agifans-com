import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const STAR = "M16 7L18.41 12.68L24.56 13.22L19.9 17.27L21.29 23.28L16 20.1L10.71 23.28L12.1 17.27L7.44 13.22L13.59 12.68Z";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#b93814" }}>
        <svg width="172" height="172" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="13.3" fill="none" stroke="#faf7f2" strokeWidth="1.3" />
          <path d={STAR} fill="#faf7f2" />
        </svg>
      </div>
    ),
    size,
  );
}
