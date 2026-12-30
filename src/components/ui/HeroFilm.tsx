"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import styles from "./HeroFilm.module.css";

const LABELS = {
  playing: "Zatrzymaj film",
  paused: "Odtwórz film",
  ended: "Odtwórz film jeszcze raz",
};

/* A visitor with reduced motion matches no source, so the browser loads no film */
const MOTION = "(prefers-reduced-motion: no-preference)";
const PHONE = `(max-width: 767px) and ${MOTION}`;

/* The backgrounds of the frame in the CSS. The browser finds them late, so the page asks for the right one early. */
const PICTURES = {
  "film-telefon-start": PHONE,
  "film-start": `(min-width: 768px) and ${MOTION}`,
  "film-telefon-koniec": "(max-width: 767px) and (prefers-reduced-motion: reduce)",
  "film-koniec": "(min-width: 768px) and (prefers-reduced-motion: reduce)",
};

/** The drawing of Lublin takes on color. The frame shows the first picture until the film plays. */
export function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<keyof typeof LABELS>("paused");

  for (const [name, media] of Object.entries(PICTURES)) {
    preload(`/film/${name}.webp`, { as: "image", media, fetchPriority: "high" });
  }

  useEffect(() => {
    const video = videoRef.current!;
    if (!matchMedia(MOTION).matches) return;
    // React does not write `muted` into the HTML, and browsers start only silent films
    video.muted = true;
    // A refusal leaves the first picture and the button "Odtwórz film"
    video.play().catch(() => {});
  }, []);

  const toggle = () => {
    const video = videoRef.current!;
    if (!video.paused && !video.ended) return video.pause();
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <section className={styles.film} aria-label="Rysunek Lublina, który nabiera kolorów">
      <div className={styles.frame}>
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setState("playing")}
          onPause={(event) => !event.currentTarget.ended && setState("paused")}
          onEnded={() => setState("ended")}
        >
          <source
            media={PHONE}
            src="/film/film-telefon.av1.mp4"
            type='video/mp4; codecs="av01.0.05M.10"'
          />
          <source media={PHONE} src="/film/film-telefon.mp4" type="video/mp4" />
          <source
            media={MOTION}
            src="/film/film.av1.mp4"
            type='video/mp4; codecs="av01.0.08M.10"'
          />
          <source media={MOTION} src="/film/film.mp4" type="video/mp4" />
        </video>
      </div>
      <button
        type="button"
        className={`${styles.button} ${styles[state]}`}
        aria-label={LABELS[state]}
        onClick={toggle}
      />
    </section>
  );
}
