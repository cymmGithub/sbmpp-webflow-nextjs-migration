import type { Metadata } from "next";
import Image from "next/image";
import { mapDescription } from "@/lib/data/buildings";
import { nb } from "@/lib/typography";
import { HouseMap } from "./HouseMap";
import { Timeline } from "./Timeline";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Historia",
  description:
    "Poznaj stuletnią historię spółdzielni mieszkaniowej SBMPP w Lublinie, od 1927 roku do chwili obecnej. Historia budynków, rozwoju i zaangażowania na rzecz mieszkańców.",
};

const engraving = (name: string, width: number, height: number) => (
  <Image src={`/images/historia/${name}.webp`} alt="" width={width} height={height} />
);

export default function HistoriaPage() {
  return (
    <div className={styles.page}>
      <header className={styles.opening}>
        <div className="container">
          <h1>Historia</h1>
          <p>
            {nb(
              "Przesuń w dół, aby prześledzić stuletnią oś czasu naszych budynków, od historycznych kamienic po współczesne projekty.",
            )}
          </p>
          <nav className={styles.years} aria-label="Lata">
            <a href="#r1925">1925</a>
            <a href="#r1960">1960</a>
            <a href="#r1983">1983</a>
            <a href="#mapa">Mapa domów</a>
          </nav>
        </div>
        <div className={styles.engravings} aria-hidden="true">
          {engraving("ryc-lewa", 640, 892)}
          {engraving("kompas", 162, 180)}
          {engraving("ryc-prawa", 640, 882)}
        </div>
      </header>

      <Timeline />

      <section id="mapa" className={styles.map}>
        <div className={`container ${styles.mapText}`}>
          <h2>21 domów na mapie</h2>
          <p>
            {nb(
              `${mapDescription} 17 z 21 domów stoi w promieniu około pół kilometra od biura.`,
            )}
          </p>
        </div>
        <HouseMap />
      </section>
    </div>
  );
}
