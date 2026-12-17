import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { t, type Problems as ProblemsContent } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";
import styles from "./Problems.module.css";

type Props = { locale: Locale; dict: Dictionary; content: ProblemsContent };

/**
 * Experience by recurring problem, grouped into families. Wide screens get a problems x projects
 * table followed by one folded card per problem; narrow screens drop the table
 * and show its cells inside each card instead.
 */
export function Problems({ locale, dict, content }: Props) {
  const { columns, families } = content;

  return (
    <section id="problems" className={`container ${styles.section}`} aria-labelledby="problems-title">
      <SectionHeading
        id="problems-title"
        kicker={dict.problems.kicker}
        title={dict.problems.title}
        intro={dict.problems.intro}
        index={3}
      />

      <table className={styles.grid} data-reveal="">
        <caption className="visually-hidden">{dict.problems.caption}</caption>
        <thead>
          <tr>
            <th scope="col">{dict.problems.problem}</th>
            {columns.map((column) => (
              <th key={column.id} scope="col">
                {column.project ? (
                  <Link href={localizedPath(locale, "projects", column.project)}>
                    {t(column.label, locale)}
                  </Link>
                ) : (
                  t(column.label, locale)
                )}
              </th>
            ))}
          </tr>
        </thead>
        {families.map((family) => (
          <tbody key={family.id}>
            <tr className={styles.familyRow}>
              <th scope="rowgroup" colSpan={columns.length + 1}>
                {t(family.title, locale)}
              </th>
            </tr>
            {family.problems.map((problem) => (
              <tr key={problem.id}>
                <th scope="row">{t(problem.title, locale)}</th>
                {columns.map((column) => {
                  const cell = problem.cells[column.id];
                  return (
                    <td key={column.id} data-filled={cell ? "" : undefined}>
                      {cell && t(cell, locale)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        ))}
      </table>

      <h3 className={styles.cardsTitle}>{dict.problems.details}</h3>
      {families.map((family) => (
        <div key={family.id} className={styles.family}>
          <div className={styles.familyHead}>
            <h4>{t(family.title, locale)}</h4>
            <p>{t(family.intro, locale)}</p>
          </div>
          <ul className={styles.cards}>
            {family.problems.map((problem) => {
              const met = columns.filter((column) => problem.cells[column.id]);
              return (
                <li key={problem.id}>
                  <details className={styles.card}>
                    <summary>
                      <span className={styles.name}>{t(problem.title, locale)}</span>
                      {met.map((column) => (
                        <span key={column.id} className={styles.cell}>
                          <b>{t(column.label, locale)}</b> {t(problem.cells[column.id], locale)}
                        </span>
                      ))}
                    </summary>
                    <dl>
                      <dt>{dict.problems.problem}</dt>
                      <dd>{t(problem.problem, locale)}</dd>
                      <dt>{dict.problems.where}</dt>
                      <dd>{met.map((column) => t(column.label, locale)).join(", ")}</dd>
                      <dt>{dict.problems.decisions}</dt>
                      <dd>{t(problem.decisions, locale)}</dd>
                      {problem.limit && (
                        <>
                          <dt>{dict.problems.limit}</dt>
                          <dd>{t(problem.limit, locale)}</dd>
                        </>
                      )}
                    </dl>
                  </details>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
