"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import styles from "./Lightbox.module.css";

interface LightboxImage {
  src: string;
  alt: string;
  /** Intrinsic pixel size of `src`: sets the aspect ratio and caps the displayed width */
  width: number;
  height: number;
}

interface LightboxProps {
  images: LightboxImage[];
  initialIndex?: number;
  /** Gets the index of the last picture, so that the page can move the focus to it */
  onClose: (index: number) => void;
}

export function Lightbox({ images, initialIndex = 0, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // No clean-up: close() in development mode would run onClose at once
  useEffect(() => {
    if (!dialogRef.current!.open) dialogRef.current!.showModal();
  }, []);

  const move = (step: number) => setIndex((i) => (i + step + images.length) % images.length);
  const close = () => dialogRef.current!.close();
  const onKeyDown = ({ key }: KeyboardEvent) => {
    if (key === "ArrowLeft") move(-1);
    if (key === "ArrowRight") move(1);
  };

  const current = images[index];
  /* As large as fits in 90vw × 90vh at the true aspect, never above intrinsic size. Also the
     `sizes` hint, so the browser picks a `w` candidate for the real box on any DPR. */
  const displayWidth = `min(${current.width}px, 90vw, calc(90vh * ${current.width} / ${current.height}))`;

  return (
    <dialog
      ref={dialogRef}
      className={styles.lightbox}
      aria-label="Zdjęcie"
      onClose={() => onClose(index)}
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <Image
        key={current.src}
        src={current.src}
        alt={current.alt}
        width={current.width}
        height={current.height}
        sizes={displayWidth}
        quality={90}
        style={{ width: displayWidth }}
        className={styles.image}
      />
      <div className={styles.head}>
        <b aria-live="polite">{current.alt}</b>
        <button type="button" onClick={close}>
          Zamknij
        </button>
      </div>
      {images.length > 1 && (
        <div className={styles.foot}>
          <button type="button" onClick={() => move(-1)}>
            Poprzednie
          </button>
          <span>
            {index + 1} z {images.length}
          </span>
          <button type="button" onClick={() => move(1)}>
            Następne
          </button>
        </div>
      )}
    </dialog>
  );
}
