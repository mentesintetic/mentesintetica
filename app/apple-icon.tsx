import { ImageResponse } from "next/og";

/** Ícone para a tela inicial do iPhone (gerado no build a partir do logotipo) */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0A0A09" }}>
        <svg width="120" height="100" viewBox="0 0 48 40">
          <polygon points="2,38 9,38 17,16 10,16" fill="#F5A70F" />
          <polygon points="15,38 22,38 34,6 27,6" fill="#F5A70F" />
          <polygon points="28,38 35,38 46,14 39,14" fill="#F5A70F" />
        </svg>
      </div>
    ),
    size
  );
}
