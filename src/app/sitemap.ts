import type { MetadataRoute } from "next";
import { languageAlternates, locales, localizedPath, siteUrl } from "@/i18n/config";
import { getProjects } from "@/lib/content";

const absolute = (paths: Record<string, string>) =>
  Object.fromEntries(Object.entries(paths).map(([lang, path]) => [lang, `${siteUrl}${path}`]));

/** Every page in both languages, each entry listing its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const home = locales.map((lang) => ({
    url: `${siteUrl}${localizedPath(lang)}`,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: { languages: absolute(languageAlternates()) },
  }));
  const projects = getProjects().flatMap((project) =>
    locales.map((lang) => ({
      url: `${siteUrl}${localizedPath(lang, "projects", project.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: absolute(languageAlternates("projects", project.slug)) },
    })),
  );
  return [...home, ...projects];
}
