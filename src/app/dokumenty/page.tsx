import type { Metadata } from "next";
import { DocumentSearch } from "./DocumentSearch";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Dokumenty",
  description:
    "Dokumenty, regulaminy i statuty Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Pobierz potrzebne formularze i regulaminy.",
};

export default function DokumentyPage() {
  return (
    <div className={`container page ${styles.documents}`}>
      <header>
        <h1>Dokumenty</h1>
        <p className="lead">
          Statut, regulaminy i wzory pism. Każdy plik otworzysz w&nbsp;telefonie.
        </p>
      </header>
      <DocumentSearch />
    </div>
  );
}
