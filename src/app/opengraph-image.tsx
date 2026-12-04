import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { brandColors } from "@/content/brand-colors";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const read = (f: string) => readFile(path.join(process.cwd(), "public", f)).then((b) => `data:image/png;base64,${b.toString("base64")}`);
  const [logo, tagline] = await Promise.all([read("brand/logo-stacked-white.png"), read("brand/tagline-white.png")]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: brandColors.ink, padding: 72, alignItems: "center", gap: 72 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={420} height={269} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 28, width: 520 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tagline} width={500} height={22} alt="" />
          <div style={{ display: "flex", color: brandColors.teal, fontSize: 30, lineHeight: 1.3, marginTop: 24 }}>
            Doctor-led Ayurvedic skin and hair care, since 1921
          </div>
        </div>
      </div>
    ),
    size,
  );
}
