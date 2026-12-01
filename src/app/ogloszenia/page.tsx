import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { announcements } from "@/lib/data/announcements";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Ogłoszenia",
  description:
    "Aktualności i ogłoszenia Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Bądź na bieżąco z wydarzeniami SBMPP.",
};

export default function OgloszeniaPage() {
  const featured = announcements[0];
  const others = announcements.slice(1);

  return (
    <section className={styles.section}>
      <div className="container">
        {/* Masthead */}
        <header className={styles.masthead}>
          <h1 className={styles.heading}>Ogłoszenia</h1>
          <p className={styles.subtitle}>
            Najnowsze informacje z życia Spółdzielni. Sprawdzaj komunikaty
            o awariach, pracach konserwacyjnych i sprawach administracyjnych.
          </p>
          <div className={styles.doubleRule} aria-hidden="true" />
        </header>

        {/* Lead story */}
        <Link href={`/ogloszenia/${featured.slug}`} className={styles.featured}>
          <div className={styles.featuredImageWrapper}>
            <Image
              src={featured.bannerImage}
              alt={featured.title}
              fill
              className={styles.featuredImage}
              sizes="(max-width: 767px) 100vw, (max-width: 991px) 600px, 60vw"
              quality={90}
              priority
            />
          </div>
          <div className={styles.featuredPanel}>
            <p className={styles.featuredMeta}>
              {featured.author}
              <span className={styles.metaDot} aria-hidden="true" />
              {featured.date}
            </p>
            <h2 className={styles.featuredTitle}>{featured.title}</h2>
            <p className={styles.featuredDescription}>{featured.description}</p>
            <span className={styles.readMore}>
              Czytaj dalej
              <svg
                className={styles.readMoreArrow}
                width="22"
                height="10"
                viewBox="0 0 22 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <path d="M0 5h20M16 1l5 4-5 4" />
              </svg>
            </span>
          </div>
        </Link>

        {/* Older notices index */}
        {others.length > 0 && (
          <div className={styles.archive}>
            <div className={styles.archiveLabel}>
              <span>Starsze ogłoszenia</span>
            </div>

            {others.map((article) => (
              <Link
                key={article.slug}
                href={`/ogloszenia/${article.slug}`}
                className={styles.row}
              >
                <p className={styles.rowMeta}>
                  {article.author}
                  <span className={styles.metaDot} aria-hidden="true" />
                  {article.date}
                </p>
                <div className={styles.rowBody}>
                  <h3 className={styles.rowTitle}>
                    {article.title}
                    <svg
                      className={styles.rowArrow}
                      width="22"
                      height="10"
                      viewBox="0 0 22 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      aria-hidden="true"
                    >
                      <path d="M0 5h20M16 1l5 4-5 4" />
                    </svg>
                  </h3>
                  <p className={`${styles.rowDescription} text-clamp-2`}>
                    {article.description}
                  </p>
                </div>
                <div className={styles.rowThumbWrapper}>
                  <Image
                    src={article.bannerImage}
                    alt={article.title}
                    fill
                    className={styles.rowThumb}
                    sizes="(max-width: 767px) 100vw, 192px"
                    quality={90}
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
