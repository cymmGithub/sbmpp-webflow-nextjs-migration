import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AnnouncementRows } from "@/components/ui/AnnouncementRows";
import { EventStamp } from "@/components/ui/EventStamp";
import { PaintedBox } from "@/components/ui/PaintedBox";
import {
  announcements,
  type AnnouncementEvent,
  type AnnouncementFact,
} from "@/lib/data/announcements";
import { eventDate } from "@/lib/eventDate";
import { nb } from "@/lib/typography";
import { ArticleContent } from "./ArticleContent";
import { imageSize } from "./imageSize";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return announcements.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = announcements.find((a) => a.slug === slug);

  if (!article) {
    return { title: "Nie znaleziono" };
  }

  return {
    title: article.title,
    description: article.description,
  };
}

/** Box with the date, the place and the further facts of an event */
function Facts({ event, facts }: { event: AnnouncementEvent; facts: AnnouncementFact[] }) {
  const { day, month, year, weekday, time } = eventDate(event.start);
  const rows: AnnouncementFact[] = [
    { label: "Kiedy", value: `${weekday}, ${day} ${month} ${year} r., godz. ${time}` },
    {
      label: "Gdzie",
      value: [event.street, event.floor].filter(Boolean).join(", "),
      note: event.place,
    },
    ...facts,
  ];

  return (
    <PaintedBox className={styles.facts}>
      <dl>
        {rows.map(({ label, value, href, note }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {href ? (
                <a href={href} target="_blank">
                  {nb(value)}
                </a>
              ) : (
                nb(value)
              )}
              {note && <small>{nb(note)}</small>}
            </dd>
          </div>
        ))}
      </dl>
    </PaintedBox>
  );
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = announcements.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const { title, description, event, facts = [], bannerImage, content } = article;
  const others = announcements.filter((other) => other.slug !== slug);

  return (
    <div className={`container ${styles.page}`}>
      <article>
        <header className={styles.header}>
          <h1>{title}</h1>
          <p className="lead">{nb(description)}</p>
          {event && <EventStamp start={event.start} className={styles.stamp} />}
        </header>
        {event && <Facts event={event} facts={facts} />}
        {bannerImage && (
          <Image
            src={bannerImage}
            alt={title}
            {...imageSize(bannerImage)}
            className={styles.banner}
            sizes="(min-width: 904px) 840px, 100vw"
            quality={90}
            priority
          />
        )}
        <ArticleContent title={title} content={content} />
      </article>
      {others.length > 0 && (
        <section className={styles.others}>
          <h2>Pozostałe ogłoszenia</h2>
          <div className="double-rule" />
          <AnnouncementRows announcements={others} />
        </section>
      )}
    </div>
  );
}
