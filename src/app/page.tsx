import Link from "next/link";
import { AnnouncementRows } from "@/components/ui/AnnouncementRows";
import { CallOffice } from "@/components/ui/CallOffice";
import { EmergencyNumbers } from "@/components/ui/EmergencyNumbers";
import { HeroFilm } from "@/components/ui/HeroFilm";
import { OfficeStatus } from "@/components/ui/OfficeStatus";
import { PaintedBox } from "@/components/ui/PaintedBox";
import { announcements } from "@/lib/data/announcements";
import { houses, statute } from "@/lib/data/buildings";
import { address } from "@/lib/data/contact";
import { nb } from "@/lib/typography";
import { HundredYears, type Slide } from "./HundredYears";
import styles from "./page.module.css";

const slides: Slide[] = [
  {
    name: statute.name,
    year: statute.year,
    text: nb(statute.summary),
    href: `/historia#r${statute.year}`,
    picture: { src: statute.image, alt: "Statut z 1925 roku w ozdobnej ramie" },
  },
  ...houses.map(({ id, title, year, summary, focus }) => ({
    id,
    name: nb(title),
    year,
    text: summary && nb(summary),
    href: `/historia#${id}`,
    focus,
  })),
];

export default function HomePage() {
  return (
    <>
      <HeroFilm />

      <section className={`container ${styles.opening}`}>
        <div className={styles.intro}>
          <h1>{nb("Jesteśmy najstarszą spółdzielnią mieszkaniową w Lublinie.")}</h1>
          <p>
            {nb(
              "16 czerwca 1925 r. urzędnicy Urzędu Wojewódzkiego, Starostwa, Izby Skarbowej, Powiatowego Urzędu Ziemskiego, Okręgowego Urzędu Miejskiego, Dyrekcji Poczty i Telegrafu oraz wielu innych urzędów z Lublina powołali do życia Spółdzielcze Stowarzyszenie Budowlano-Mieszkaniowe Urzędników Państwowych w Lublinie.",
            )}
          </p>
        </div>
        {/* The beige spreads while the film takes on color */}
        <PaintedBox className={styles.contact} delay={1500}>
          <section>
            <h2>Biuro</h2>
            <p className={styles.status}>
              <OfficeStatus />
            </p>
            <CallOffice />
            <p className={styles.address}>
              <Link href="/kontakt">{nb(`${address.street}, dojazd i formularz`)}</Link>
            </p>
          </section>
          <section>
            <h2 className="text-red">Awaria</h2>
            <EmergencyNumbers />
          </section>
        </PaintedBox>
      </section>

      <section className={`container ${styles.news}`}>
        <div className="section-head">
          <h2>Ogłoszenia</h2>
          <Link href="/ogloszenia">Wszystkie ogłoszenia</Link>
        </div>
        <div className="double-rule" />
        <AnnouncementRows announcements={announcements} />
      </section>

      <HundredYears
        heading={nb(
          "Od pokoleń działamy na rzecz naszych mieszkańców, kontynuując misję założycieli (1925–2025).",
        )}
        slides={slides}
      />
    </>
  );
}
