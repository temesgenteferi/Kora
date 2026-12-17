import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

/**
 * /og.png · Social preview (1200×630), rendered once at build into out/og.png (a route, so the file keeps its .png name on static hosts). The lockup is placed whole from the brand file
 * (brand rule 1); the line is set in Geist, which ships with the image renderer.
 */
export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

const logo = await readFile(join(process.cwd(), "public/brand/kora-lockup-offwhite-on-green.svg"), "base64");
const logoSrc = `data:image/svg+xml;base64,${logo}`;

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#46614b",
          color: "#faf8f4",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by next/og, not a page image */}
        <img src={logoSrc} width={254} height={56} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 64, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 900, display: "flex" }}>
            Legal insight for confident business decisions.
          </div>
          <div style={{ fontSize: 26, color: "#d6e0d2", display: "flex" }}>Addis Ababa · Johannesburg</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
