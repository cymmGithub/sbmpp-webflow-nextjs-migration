"use client";

import { Fragment, useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  timelineItems,
  bottomDescription,
  mapImage,
  mapCaption,
} from "@/lib/data/buildings";
import { Lightbox } from "@/components/ui/Lightbox";
import styles from "./page.module.css";

interface LightboxState {
  open: boolean;
  index: number;
}

/* Flat list of all timeline photos for the lightbox */
const allPhotos = timelineItems.flatMap((item) => item.photos);

export function HistoriaContent() {
  const [lightbox, setLightbox] = useState<LightboxState>({ open: false, index: 0 });
  const [progressHeight, setProgressHeight] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const entryRefs = useRef<(HTMLDivElement | null)[]>([]);

  const lightboxImages = allPhotos.map((photo) => ({
    src: photo.lightboxImage ?? photo.image,
    alt: photo.title,
    width: 800,
    height: 600,
  }));

  /* Brass progress line: from timeline top down to mid-viewport */
  const handleScroll = useCallback(() => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const timelineTop = rect.top + window.scrollY;
    const timelineHeight = rect.height;
    const scrollPos = window.scrollY + window.innerHeight * 0.5;
    const progress = Math.min(
      Math.max((scrollPos - timelineTop) / timelineHeight, 0),
      1
    );
    setProgressHeight(progress * timelineHeight);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  /* Intersection Observer for fade-in */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const currentRefs = entryRefs.current;
    currentRefs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      currentRefs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const openLightbox = (index: number) => {
    setLightbox({ open: true, index });
  };

  /* Running photo index across items, for lightbox indexing */
  let photoIndex = 0;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.heading}>Historia</h1>
        <p className={styles.subtitle}>
          Przesuń w dół, aby prześledzić stuletnią oś czasu naszych budynków
          &ndash; od historycznych kamienic po współczesne projekty.
        </p>
      </section>

      <section className={styles.timelineSection}>
        <div className={styles.timeline} ref={timelineRef}>
          <div className={styles.progressBarTrack} />
          <div
            className={styles.progressBarFill}
            style={{ height: `${progressHeight}px` }}
          />

          {timelineItems.map((item, i) => (
            <Fragment key={item.year}>
            <div
              className={styles.timelineEntry}
              ref={(el) => {
                entryRefs.current[i] = el;
              }}
            >
              <div className={styles.entryLeft}>
                <div className={styles.yearLabel}>{item.year}</div>
                {item.quote && <p className={styles.sideNote}>{item.quote}</p>}
              </div>

              <div className={styles.entryCenter}>
                <div className={styles.dot} />
              </div>

              <div className={styles.entryRight}>
                {item.photos.map((photo, p) => {
                  const index = photoIndex++;
                  return (
                    <div key={photo.title} className={styles.photoBlock}>
                      <h3
                        className={`${styles.entryTitle} ${
                          i === 0 ? styles.entryTitleFirst : ""
                        }`}
                      >
                        {photo.title}
                      </h3>
                      <Image
                        src={photo.image}
                        alt={photo.title}
                        width={800}
                        height={600}
                        priority={i === 0 && p === 0}
                        className={`${styles.entryImage} ${
                          photo.halfWidth ? styles.entryImageHalf : ""
                        }`}
                        onClick={() => openLightbox(index)}
                      />
                      {photo.caption && (
                        <p className={styles.entryDescription}>{photo.caption}</p>
                      )}
                      {photo.source && (
                        <a
                          href={photo.source.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.sourceLink}
                        >
                          <span>{photo.source.label}</span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"
                            />
                            <path
                              fillRule="evenodd"
                              d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            {i === 0 && (
              <div className={styles.legend}>
                <span className={styles.legendRok}>Rok budowy</span>
                <span className={styles.legendDzis}>Dziś</span>
              </div>
            )}
            </Fragment>
          ))}
        </div>
      </section>

      <section className={styles.bottomSection}>
        <p className={styles.bottomDescription}>{bottomDescription}</p>
        <Image
          src={mapImage.src}
          alt={mapImage.alt}
          width={1312}
          height={880}
          className={styles.mapImage}
        />
        <p className={styles.mapCaption}>{mapCaption}</p>
      </section>

      {lightbox.open && (
        <Lightbox
          images={lightboxImages}
          initialIndex={lightbox.index}
          onClose={() => setLightbox({ open: false, index: 0 })}
        />
      )}
    </div>
  );
}
