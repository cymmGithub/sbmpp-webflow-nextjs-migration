import type { Metadata } from "next";
import { DokumentyContent } from "./DokumentyContent";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Dokumenty",
  description:
    "Dokumenty, regulaminy i statuty Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Pobierz potrzebne formularze i regulaminy.",
};

export default function DokumentyPage() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.heading}>Dokumenty</h1>
          <p className={styles.subtitle}>
            Oficjalne dokumenty, wytyczne operacyjne oraz statuty i regulaminy
            Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych
            w Lublinie. Można je wyszukać oraz pobrać.
          </p>
        </div>
        <DokumentyContent />
      </div>
    </section>
  );
}
