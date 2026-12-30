"use client";

import { useState } from "react";
import { SearchIcon } from "@/components/icons/icons";
import { DocumentList, DocumentRow, documentRow } from "@/components/ui/DocumentList";
import { officePhone } from "@/lib/data/contact";
import { documentGroups, documents, type Document } from "@/lib/data/documents";
import { nb } from "@/lib/typography";
import styles from "./page.module.css";

/** Without upper case and Polish letters. "ł" has no form that normalize() can split. */
const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const searchable = new Map(
  documents.map((item) => [item.id, plain(`${item.shortTitle} ${item.note} ${item.title}`)]),
);

const rows = (items: Document[]) =>
  items.map((item) => <DocumentRow key={item.id} {...documentRow(item)} />);

export function DocumentSearch() {
  const [query, setQuery] = useState("");
  const words = plain(query).split(/\s+/).filter(Boolean);
  const found = documents.filter(({ id }) =>
    words.every((word) => searchable.get(id)!.includes(word)),
  );

  return (
    <>
      <div className={styles.search}>
        <label className="visually-hidden" htmlFor="szukaj">
          Szukaj dokumentu
        </label>
        <SearchIcon />
        <input
          id="szukaj"
          type="search"
          placeholder="Szukaj, na przykład: woda"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {documentGroups.map(({ id, title }) => {
        const group = found.filter((item) => item.group === id);
        const older = group.filter((item) => item.older);
        if (!group.length) return null;
        return (
          <DocumentList
            key={id}
            title={title}
            large={id === "forms"}
            extra={
              older.length > 0 && (
                <details className={styles.older} open={words.length > 0 || undefined}>
                  <summary>Starsze wersje statutu: 2013, 2010, 2008</summary>
                  <ul>{rows(older)}</ul>
                </details>
              )
            }
          >
            {rows(group.filter((item) => !item.older))}
          </DocumentList>
        );
      })}

      <p className={styles.missing} role="status">
        {!found.length && (
          <>
            {nb(
              `Nie ma dokumentu „${query.trim()}”. Wpisz krótsze słowo, na przykład „woda”, albo zadzwoń do biura: `,
            )}
            <a href={officePhone.href}>{nb(officePhone.label)}</a>.
          </>
        )}
      </p>
    </>
  );
}
