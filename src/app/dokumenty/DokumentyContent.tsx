"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { Modal } from "@/components/ui/Modal";
import { documents } from "@/lib/data/documents";
import type { Document } from "@/lib/data/documents";
import styles from "./page.module.css";

type ViewMode = "grid" | "list";

const VIEW_STORAGE_KEY = "dokumenty-view";

export function DokumentyContent() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<ViewMode>("grid");
  const [modalDoc, setModalDoc] = useState<Document | null>(null);

  /* Restore the saved view after mount (avoids hydration mismatch) */
  useEffect(() => {
    const saved = localStorage.getItem(VIEW_STORAGE_KEY);
    if (saved === "list" || saved === "grid") setView(saved);
  }, []);

  const switchView = (mode: ViewMode) => {
    setView(mode);
    localStorage.setItem(VIEW_STORAGE_KEY, mode);
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return documents;
    const query = search.toLowerCase();
    return documents.filter(
      (doc) =>
        doc.title.toLowerCase().includes(query) ||
        doc.description.toLowerCase().includes(query)
    );
  }, [search]);

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.searchWrapper}>
          <svg
            className={styles.searchIcon}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Szukaj..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Szukaj dokumentu"
          />
        </div>

        <div
          className={styles.viewToggle}
          role="group"
          aria-label="Przełącz widok dokumentów"
        >
          <button
            type="button"
            className={`${styles.viewButton} ${
              view === "grid" ? styles.viewButtonActive : ""
            }`}
            onClick={() => switchView("grid")}
            aria-pressed={view === "grid"}
            aria-label="Widok siatki"
            title="Widok siatki"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="0" y="0" width="7" height="7" />
              <rect x="9" y="0" width="7" height="7" />
              <rect x="0" y="9" width="7" height="7" />
              <rect x="9" y="9" width="7" height="7" />
            </svg>
          </button>
          <button
            type="button"
            className={`${styles.viewButton} ${
              view === "list" ? styles.viewButtonActive : ""
            }`}
            onClick={() => switchView("list")}
            aria-pressed={view === "list"}
            aria-label="Widok listy"
            title="Widok listy"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="0" y="1" width="3" height="3" />
              <rect x="5" y="1.5" width="11" height="2" />
              <rect x="0" y="6.5" width="3" height="3" />
              <rect x="5" y="7" width="11" height="2" />
              <rect x="0" y="12" width="3" height="3" />
              <rect x="5" y="12.5" width="11" height="2" />
            </svg>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.noResults}>
          <p className={styles.noResultsText}>
            Nie znaleziono dokumentów pasujących do wyszukiwania.
          </p>
        </div>
      ) : view === "grid" ? (
        <div key="grid" className={`${styles.documentsGrid} ${styles.viewFade}`}>
          {filtered.map((doc, index) => (
            <div key={doc.id} className={styles.documentCard}>
              <Image
                src={doc.previewImage}
                alt={`Podgląd: ${doc.title}`}
                width={280}
                height={380}
                sizes="(max-width: 599px) 72px, 280px"
                priority={index < 3}
                className={styles.documentPreview}
              />
              <h2 className={styles.documentTitle}>{doc.title}</h2>
              <span className={styles.documentFormat}>
                {doc.format.toUpperCase()}
              </span>
              <p className={styles.documentDescription}>{doc.description}</p>
              <div className={styles.buttonGroup}>
                <button
                  className={styles.previewButton}
                  onClick={() => setModalDoc(doc)}
                  type="button"
                >
                  Podgląd
                </button>
                <a
                  className={styles.downloadButton}
                  href={doc.downloadUrl}
                  download
                >
                  Pobierz
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div key="list" className={`${styles.documentsList} ${styles.viewFade}`}>
          {filtered.map((doc, index) => (
            <div key={doc.id} className={styles.documentRow}>
              <button
                type="button"
                className={styles.rowThumbButton}
                onClick={() => setModalDoc(doc)}
                aria-label={`Podgląd: ${doc.title}`}
              >
                <Image
                  src={doc.previewImage}
                  alt={`Podgląd: ${doc.title}`}
                  width={56}
                  height={76}
                  priority={index < 6}
                  className={styles.rowThumb}
                />
              </button>
              <div className={styles.rowText}>
                <h2 className={styles.rowTitle}>{doc.title}</h2>
                <span className={styles.documentFormat}>
                  {doc.format.toUpperCase()}
                </span>
                <p className={`${styles.rowDescription} text-clamp-2`}>
                  {doc.description}
                </p>
              </div>
              <div className={styles.rowActions}>
                <button
                  className={`${styles.previewButton} ${styles.compact}`}
                  onClick={() => setModalDoc(doc)}
                  type="button"
                >
                  Podgląd
                </button>
                <a
                  className={`${styles.downloadButton} ${styles.compact}`}
                  href={doc.downloadUrl}
                  download
                >
                  Pobierz
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalDoc && (
        <Modal
          imageSrc={modalDoc.previewImage}
          alt={`Podgląd: ${modalDoc.title}`}
          onClose={() => setModalDoc(null)}
        />
      )}
    </>
  );
}
