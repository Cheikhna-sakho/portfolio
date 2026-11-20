import { hasLocale, locales } from "@/i18n/config";
import { getProject, getProjects, t } from "@/lib/content";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Case study · Cheikhna Sakho";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () =>
  locales.flatMap((lang) => getProjects().map((project) => ({ lang, slug: project.slug })));

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const locale = hasLocale(lang) ? lang : "fr";
  const project = getProject(slug);
  if (!project)
    return renderOg({ eyebrow: "Cheikhna Sakho", title: "cheikhnasakho.fr", subtitle: "", footer: "" });
  return renderOg({
    eyebrow: `${locale === "fr" ? "Étude de cas" : "Case study"} · Cheikhna Sakho`,
    title: t(project.title, locale),
    subtitle: t(project.tagline, locale),
    footer: project.stack.slice(0, 4).join(" · "),
  });
}
