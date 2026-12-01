import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { announcements, type Announcement } from "@/lib/data/announcements";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Ogłoszenia",
  description:
    "Aktualności i ogłoszenia Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Bądź na bieżąco z wydarzeniami SBMPP.",
};

/* Author and date below the description, as on live (logo is live's author image) */
function Byline({ article }: { article: Announcement }) {
  return (
    <div className={styles.byline}>
      <Image
        src="/images/sbmpp-logo-cms.svg"
        alt=""
        width={61}
        height={40}
        className={styles.bylineLogo}
      />
      <div>
        <p className={styles.bylineAuthor}>{article.author}</p>
        <p className={styles.bylineDate}>{article.date}</p>
      </div>
    </div>
  );
}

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
            Najnowsze informacje z życia Spółdzielni. Sprawdź komunikaty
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
              sizes="(max-width: 767px) 100vw, (max-width: 991px) 600px, 50vw"
              quality={90}
              priority
            />
          </div>
          <div className={styles.featuredPanel}>
            <h2 className={styles.featuredTitle}>{featured.title}</h2>
            <p className={styles.featuredDescription}>{featured.description}</p>
            <Byline article={featured} />
          </div>
        </Link>

        {/* Older notices index */}
        {others.length > 0 && (
          <div className={styles.archive}>
            {others.map((article) => (
              <Link
                key={article.slug}
                href={`/ogloszenia/${article.slug}`}
                className={styles.row}
              >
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
                  <Byline article={article} />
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
