import { hasLocale, locales } from "@/i18n/config";
import { getProfile, t } from "@/lib/content";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Cheikhna Sakho · Full-stack & AI developer";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : "fr";
  const profile = getProfile();
  return renderOg({
    eyebrow: t(profile.role, locale),
    title: profile.name,
    subtitle: t(profile.headline, locale),
    footer: `${t(profile.availability.detail, locale)} · cheikhnasakho.fr`,
    withPhoto: true,
  });
}
