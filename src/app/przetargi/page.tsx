import type { Metadata } from "next";
import { DocumentList, DocumentRow, documentRow } from "@/components/ui/DocumentList";
import { documents } from "@/lib/data/documents";
import { tenders } from "@/lib/data/tenders";
import { nb } from "@/lib/typography";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Przetargi",
  description:
    "Aktualne postępowania przetargowe Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Pobierz dokumentację przetargową i złóż ofertę.",
};

const rules = documents.find(({ id }) => id === "regulamin-organizowania-przetargow")!;

export default function PrzetargiPage() {
  return (
    <div className="container container-narrow page">
      <header>
        <h1>Postępowania przetargowe</h1>
        <p className="lead">
          {nb(
            tenders.length
              ? "Poniżej znajdują się szczegółowe wymagania, terminy oraz dokumentacja niezbędna do złożenia oferty."
              : "Obecnie nie prowadzimy żadnego przetargu. Gdy ogłosimy nowy, wymagania, terminy i dokumenty będą na tej stronie.",
          )}
        </p>
        <div className="double-rule" />
      </header>

      {tenders.map(({ id, title, deadline, description, attachments }) => (
        <article key={id} className={styles.tender}>
          <p className={styles.deadline}>{nb(`Przetarg otwarty do: ${deadline}`)}</p>
          <h2>{nb(title)}</h2>
          <ul>
            {description.map((item) => (
              <li key={item}>{nb(item)}</li>
            ))}
          </ul>
          {attachments.length > 0 && (
            <DocumentList title="Załączniki">
              {attachments.map(({ title: name, previewImage, downloadUrl }) => (
                <DocumentRow
                  key={downloadUrl}
                  title={name}
                  image={previewImage}
                  href={downloadUrl}
                  download
                  meta={downloadUrl.split(".").pop()!.toUpperCase()}
                />
              ))}
            </DocumentList>
          )}
        </article>
      ))}

      <DocumentList title="Zasady">
        <DocumentRow {...documentRow(rules)} title={rules.title} />
      </DocumentList>
    </div>
  );
}
