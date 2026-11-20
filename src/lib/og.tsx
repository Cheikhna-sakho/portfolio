import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/*
 * Shared renderer for the social preview images (1200x630) shown when a link
 * to the site is shared on LinkedIn, Slack or WhatsApp. Same palette as the
 * site; Lato because the image renderer needs TTF fonts, not WOFF2.
 */

export const ogSize = { width: 1200, height: 630 };

const colors = { paper: "#f3eee4", card: "#fbf8f2", ink: "#14213d", muted: "#4d5670", signal: "#e4572e" };

const fontsDir = join(process.cwd(), "src/fonts/og");
const fonts = Promise.all([
  readFile(join(fontsDir, "Lato-Regular.ttf")),
  readFile(join(fontsDir, "Lato-Bold.ttf")),
]);
const photo = readFile(join(process.cwd(), "public/cheikhna-sakho.jpg"), "base64").then(
  (data) => `data:image/jpeg;base64,${data}`,
);

type OgContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
  /** Show the portrait on the right (home page). */
  withPhoto?: boolean;
};

export async function renderOg({ eyebrow, title, subtitle, footer, withPhoto = false }: OgContent) {
  const [regular, bold] = await fonts;
  const portrait = withPhoto ? await photo : null;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: colors.paper,
        color: colors.ink,
        fontFamily: "Lato",
        padding: "64px 72px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: colors.muted }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: colors.signal }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, paddingRight: portrait ? 48 : 0 }}>
          <div
            style={{
              fontSize: title.length > 18 ? 76 : 96,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.3, color: colors.muted }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 700 }}>
          <div style={{ width: 40, height: 3, background: colors.signal }} />
          {footer}
        </div>
      </div>
      {portrait && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignSelf: "center",
            padding: "12px 12px 0",
            background: colors.card,
            borderRadius: 6,
            boxShadow: "0 24px 50px -20px rgba(20, 33, 61, 0.45)",
            transform: "rotate(-3deg)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not the DOM */}
          <img src={portrait} width={300} height={375} alt="" style={{ borderRadius: 3 }} />
          <div
            style={{
              display: "flex",
              padding: "12px 4px 14px",
              fontSize: 18,
              letterSpacing: 2,
              color: colors.ink,
            }}
          >
            CHEIKHNA SAKHO · PARIS
          </div>
        </div>
      )}
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Lato", data: regular, weight: 400, style: "normal" },
        { name: "Lato", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
