import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

const COLORS = {
  bg: "#0b0b0c",
  fg: "#ececee",
  muted: "#a0a0a8",
  faint: "#85858e",
  border: "#2a2a2e",
  accent: "#5eead4",
};

const STAGES = ["ingest", "transform", "store", "serve"];

function loadFont(file) {
  return readFile(join(process.cwd(), "public", "fonts", file));
}

function Pipeline() {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {STAGES.map((stage, i) => (
        <div key={stage} style={{ display: "flex", alignItems: "center" }}>
          {i > 0 && (
            <div
              style={{
                width: 56,
                height: 2,
                margin: "0 14px",
                background: i > 1 ? COLORS.accent : COLORS.border,
                opacity: i > 1 ? 0.55 : 1,
              }}
            />
          )}
          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: i === 1 ? COLORS.accent : COLORS.faint,
            }}
          >
            {stage}
          </div>
        </div>
      ))}
    </div>
  );
}

export async function renderOgCard({ eyebrow, title, description }) {
  const [medium, bold] = await Promise.all([
    loadFont("GoogleSans-Medium.ttf"),
    loadFont("GoogleSans-Bold.ttf"),
  ]);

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
          background: COLORS.bg,
          fontFamily: "Google Sans",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: COLORS.accent,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: COLORS.fg,
            }}
          >
            {title}
          </div>
          {description && (
            <div
              style={{
                display: "flex",
                marginTop: 28,
                maxWidth: 960,
                fontSize: 32,
                lineHeight: 1.4,
                color: COLORS.muted,
              }}
            >
              {description}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 32,
            borderTop: `1px solid ${COLORS.border}`,
          }}
        >
          <Pipeline />
          <div style={{ display: "flex", fontSize: 26, color: COLORS.fg }}>aryankr.in</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Google Sans", data: medium, weight: 500, style: "normal" },
        { name: "Google Sans", data: bold, weight: 700, style: "normal" },
      ],
    }
  );
}
