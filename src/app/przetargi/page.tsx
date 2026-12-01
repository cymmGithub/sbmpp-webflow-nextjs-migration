import type { Metadata } from "next";
import { PrzetargiContent } from "./PrzetargiContent";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Przetargi",
  description:
    "Aktualne postępowania przetargowe Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Pobierz dokumentację przetargową i złóż ofertę.",
};

export default function PrzetargiPage() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.heading}>Postępowania przetargowe</h1>
          <p className={styles.subtitle}>
            Poniżej znajdują się szczegółowe wymagania, terminy oraz
            dokumentacja niezbędna do złożenia oferty.
          </p>
          <div className={styles.doubleRule} aria-hidden="true" />
        </div>
        <PrzetargiContent />
      </div>
    </section>
  );
}
