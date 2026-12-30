import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EventStamp } from "@/components/ui/EventStamp";
import { announcements } from "@/lib/data/announcements";
import { eventDate } from "@/lib/eventDate";
import { nb } from "@/lib/typography";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Ogłoszenia",
  description:
    "Aktualności i ogłoszenia Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Bądź na bieżąco z wydarzeniami SBMPP.",
};

/** The newest announcement, if it is about an event */
function EventCard() {
  const { slug, title, author, description, event, eventSummary } = announcements[0];
  if (!event) return null;
  const { day, month, year, weekday, time } = eventDate(event.start);
  const place = [event.place, event.street, event.floor].filter(Boolean).join(", ");

  return (
    <Link href={`/ogloszenia/${slug}`} className={styles.card}>
      <div className={styles.calendar}>
        <b>{day}</b>
        <span>
          {month} {year}
        </span>
        <small>
          {weekday}, {time}
        </small>
        <EventStamp start={event.start} className={styles.stamp} />
      </div>
      <div className={styles.cardText}>
        <h2>{title}</h2>
        <p>{nb(`${eventSummary ?? description} ${place}.`)}</p>
        <p className={styles.author}>{author}</p>
      </div>
    </Link>
  );
}

export default function OgloszeniaPage() {
  const rows = announcements[0].event ? announcements.slice(1) : announcements;

  return (
    <div className="container page">
      <header>
        <h1>Ogłoszenia</h1>
        <p className="lead">Najnowsze informacje z&nbsp;życia Spółdzielni.</p>
        <div className="double-rule" />
      </header>
      <EventCard />
      {rows.map(({ slug, title, description, author, bannerImage }) => (
        <Link key={slug} href={`/ogloszenia/${slug}`} className={styles.row}>
          <div>
            <h2>{title}</h2>
            <p>{nb(description)}</p>
            <p className={styles.author}>{author}</p>
          </div>
          {bannerImage && (
            <span className={styles.picture}>
              <Image
                src={bannerImage}
                alt=""
                fill
                sizes="(min-width: 768px) 240px, 100vw"
                quality={90}
              />
            </span>
          )}
        </Link>
      ))}
    </div>
  );
}
