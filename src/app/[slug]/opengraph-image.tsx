import { ImageResponse } from "next/og";
import { getTool } from "@/content";
import { getCategoryBySlug } from "@/content/categories";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const categoryTagline: Record<string, string> = {
  "image-tools": "Convert, resize and compress images in your browser",
  "media-tools": "Convert audio and video in your browser",
  "health-tools": "Calorie, BMI, BMR, TDEE and macro calculators",
};

export async function generateImageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  const category = getCategoryBySlug(slug);
  return [{ id: "image", alt: tool ? tool.h1 : category ? category.name : site.name, size, contentType }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  const category = getCategoryBySlug(slug);

  const heading = tool ? tool.h1 : category ? category.name : site.name;
  const tagline = tool ? tool.intro : category ? categoryTagline[category.slug] : site.tagline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #eff6ff 0%, #ffffff 60%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 18,
              background: "#2563eb",
              color: "#fff",
              fontSize: 36,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            DS
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#0f172a" }}>{site.name}</div>
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: heading.length > 28 ? 56 : 68,
            fontWeight: 800,
            color: "#0f172a",
            lineHeight: 1.1,
          }}
        >
          {heading}
        </div>
        {tagline && (
          <div style={{ marginTop: 24, fontSize: 30, color: "#475569", maxWidth: 1000 }}>{tagline}</div>
        )}
      </div>
    ),
    size,
  );
}
