import Link from "next/link";
import type { Announcement } from "@/lib/data/announcements";
import { eventDate } from "@/lib/eventDate";
import { nb } from "@/lib/typography";
import { EventStamp } from "./EventStamp";
import styles from "./AnnouncementRows.module.css";

/** Date and place of the event, or the description if the announcement has no event */
function summary({ event, description }: Announcement): string {
  if (!event) return description;
  const { day, month, year, time } = eventDate(event.start);
  return `${day} ${month} ${year} r., godz. ${time}, ${event.street}`;
}

export function AnnouncementRows({ announcements }: { announcements: Announcement[] }) {
  return (
    <ul className={styles.rows}>
      {announcements.map((item) => (
        <li key={item.slug}>
          <Link href={`/ogloszenia/${item.slug}`}>
            <h3>{item.title}</h3>
            <p>{nb(summary(item))}</p>
            {item.event && <EventStamp start={item.event.start} className={styles.stamp} />}
          </Link>
        </li>
      ))}
    </ul>
  );
}
