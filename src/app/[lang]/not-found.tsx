import Link from "next/link";
import { lang } from "next/root-params";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { defaultLocale, hasLocale, localizedPath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./not-found.module.css";

export default async function NotFound() {
  const value = await lang();
  const locale = hasLocale(value) ? value : defaultLocale;
  const dict = await getDictionary(locale);
  const home = localizedPath(locale);

  return (
    <>
      <Header locale={locale} dict={dict} alternateHref={localizedPath(locale === "fr" ? "en" : "fr")} />
      <main id="main" className={`container ${styles.main}`}>
        <p className={`mono ${styles.code}`}>404</p>
        <h1 className={styles.title}>{dict.notFound.title}</h1>
        <p className={styles.body}>{dict.notFound.body}</p>
        <Link href={home} className={styles.home}>
          {dict.notFound.home} <span aria-hidden="true">→</span>
        </Link>
      </main>
      <Footer dict={dict} />
    </>
  );
}
