import type { ReactNode } from "react";
import Image from "next/image";
import type { Document } from "@/lib/data/documents";
import { nb, pageCount } from "@/lib/typography";
import styles from "./DocumentList.module.css";

interface DocumentRowProps {
  title: string;
  note?: string;
  image: string;
  href: string;
  /** Saves the file instead of opening it in a new tab */
  download?: boolean;
  /** Format and size of the file that the row opens */
  meta: string;
  /** File for editing. The row gets two buttons. */
  original?: Document["original"];
}

/** The link of the title covers the whole row */
export function DocumentRow(props: DocumentRowProps) {
  const { title, note, image, href, download, meta, original } = props;
  const label = nb(title);
  return (
    <li className={styles.row}>
      <span className={styles.preview}>
        <Image src={image} alt="" fill sizes={original ? "(min-width: 1000px) 380px, 64px" : "64px"} />
      </span>
      <div>
        <h3>
          <a href={href} download={download} target={download ? undefined : "_blank"}>
            {label}
            <span className="visually-hidden">, {meta}</span>
          </a>
        </h3>
        {note && <p className={styles.note}>{nb(note)}</p>}
        {original ? (
          <p className={styles.actions}>
            <a href={href} target="_blank" aria-label={`Podgląd: ${label}`}>
              Podgląd
            </a>
            <a href={original.url} download aria-label={`Pobierz ${original.format}: ${label}`}>
              Pobierz {original.format}
            </a>
          </p>
        ) : (
          <p className={styles.meta} aria-hidden="true">
            {meta}
          </p>
        )}
      </div>
    </li>
  );
}

export function documentRow({ shortTitle, note, previewImage, pdfUrl, pages, original }: Document) {
  return {
    title: shortTitle,
    note,
    image: previewImage,
    href: pdfUrl,
    meta: `PDF, ${pageCount(pages)}`,
    original,
  };
}

interface DocumentListProps {
  title: string;
  /** Large previews on computers, for the forms */
  large?: boolean;
  /** Stands below the rows */
  extra?: ReactNode;
  children: ReactNode;
}

export function DocumentList({ title, large, extra, children }: DocumentListProps) {
  return (
    <section className={`${styles.list} ${large ? styles.large : ""}`}>
      <h2>{title}</h2>
      <ul>{children}</ul>
      {extra}
    </section>
  );
}
