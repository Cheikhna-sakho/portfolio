import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { ChapterIndicator } from "@/components/ChapterIndicator";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Problems } from "@/components/Problems";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { hasLocale, localizedPath, siteUrl } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getJourney, getProblems, getProfile, getProjects, getSkills, t } from "@/lib/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const profile = getProfile();

  // Structured data so search engines know who the site is about.
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: t(profile.role, lang),
    url: `${siteUrl}${localizedPath(lang)}`,
    image: profile.photo ? `${siteUrl}${profile.photo.src}` : undefined,
    address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
    sameAs: [profile.links.github, profile.links.linkedin].filter(Boolean),
    knowsAbout: getSkills()
      .filter((group) => t(group.group, "en") !== "Languages")
      .flatMap((group) => group.items.map((item) => t(item, lang))),
    alumniOf: [
      { "@type": "EducationalOrganization", name: "ETNA" },
      { "@type": "EducationalOrganization", name: "Epitech" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so no value can ever close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Header locale={lang} dict={dict} alternateHref={localizedPath(lang === "fr" ? "en" : "fr")} />
      <main id="main">
        <Hero locale={lang} dict={dict} profile={profile} />
        <Projects locale={lang} dict={dict} projects={getProjects()} />
        <Journey locale={lang} dict={dict} steps={getJourney()} />
        <Problems locale={lang} dict={dict} content={getProblems()} />
        <Skills locale={lang} dict={dict} groups={getSkills()} />
        <About locale={lang} dict={dict} profile={profile} />
        <Contact locale={lang} dict={dict} profile={profile} />
      </main>
      <Footer dict={dict} />
      <ChapterIndicator
        chapters={(["projects", "journey", "problems", "skills", "about", "contact"] as const).map((id) => ({
          id,
          label: dict[id].kicker,
        }))}
      />
    </>
  );
}
