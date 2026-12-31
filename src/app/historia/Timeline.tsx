"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/ui/Lightbox";
import { PaintedImage } from "@/components/ui/PaintedImage";
import {
  founders,
  houses,
  statute,
  timelineItems,
  warYears,
  type House,
} from "@/lib/data/buildings";
import { nb } from "@/lib/typography";
import styles from "./Timeline.module.css";

const WAR_FOLLOWS = 1933;

const pictures = [
  { ...statute.lightbox, alt: statute.name },
  ...houses.map(({ title, year, lightbox }) => ({ ...lightbox, alt: `${title}, ${year}` })),
];

/** The line of the axis. Its brass part reaches as far as the visitor scrolled. */
function Axis() {
  const lineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = lineRef.current!.getBoundingClientRect();
      const reached = Math.min(height, Math.max(0, innerHeight * 0.62 - top));
      progressRef.current!.style.height = `${reached}px`;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={lineRef} className={styles.axis} aria-hidden="true">
      <i ref={progressRef} />
    </div>
  );
}

/** The dot and the year next to a photo, for computers. Screen readers read the year in the h2. */
const mark = (year: number) => (
  <span className={styles.mark} aria-hidden="true">
    {year}
  </span>
);

export function Timeline() {
  const [open, setOpen] = useState<number | null>(null);
  const photos = useRef<(HTMLButtonElement | null)[]>([]);

  const zoom = (index: number, label: string) => ({
    ref: (button: HTMLButtonElement | null) => {
      photos.current[index] = button;
    },
    type: "button" as const,
    "aria-label": label,
    onClick: () => setOpen(index),
  });

  const house = ({ id, title, caption, focus, ratio }: House, year?: number) => (
    <figure key={id} id={id} className={styles.house}>
      <h3>{nb(title)}</h3>
      <div className={styles.photo}>
        <button
          {...zoom(houses.findIndex((other) => other.id === id) + 1, `Powiększ zdjęcie: ${title}`)}
        >
          <PaintedImage id={id} alt="" focus={focus} ratio={ratio} />
        </button>
        {year && mark(year)}
      </div>
      {caption && <p>{nb(caption)}</p>}
    </figure>
  );

  return (
    <div className={styles.timeline}>
      <Axis />

      <article className={styles.entry}>
        <h2 id={`r${statute.year}`}>{statute.year}</h2>
        <div className={styles.content}>
          <p className={styles.start}>{statute.title}</p>
          <div className={styles.photo}>
            <button className={styles.statute} {...zoom(0, "Powiększ skan statutu")}>
              <Image
                src={statute.image}
                alt="Pierwsza strona drukowanego statutu z 1925 roku w ozdobnej ramie"
                width={540}
                height={807}
                sizes="(min-width: 1000px) 240px, 46vw"
              />
            </button>
            {mark(statute.year)}
          </div>
          <p>
            {nb(statute.caption)}{" "}
            <a href={statute.source.href} target="_blank" rel="noopener noreferrer">
              {nb(statute.source.label)}
            </a>
          </p>
        </div>
      </article>

      <article className={`${styles.entry} ${styles.left} ${styles.quote}`}>
        <div className={styles.content}>
          <blockquote>{nb(founders.quote)}</blockquote>
          <p>{nb(founders.text)}</p>
        </div>
      </article>

      <p className={styles.note}>
        {nb(
          "Przy osi stoi rok budowy. Zdjęcia pokazują domy dziś, a rysunki powstały na ich podstawie.",
        )}
      </p>

      {timelineItems.map(({ year, quote, houses: group }, i) => {
        const small = group.length === 1 && !group[0].caption;
        const className = [styles.entry, i % 2 && styles.left, small && styles.small];
        const nextToAxis = i % 2 ? group.length - 1 : 0;
        return (
          <Fragment key={year}>
            <article className={className.filter(Boolean).join(" ")}>
              <h2 id={`r${year}`}>{year}</h2>
              <div className={styles.content}>
                {group.length > 1 ? (
                  <div className={styles.pair}>
                    {group.map((item, j) => house(item, j === nextToAxis ? year : undefined))}
                  </div>
                ) : (
                  house(group[0], year)
                )}
                {quote && <p>{nb(quote)}</p>}
              </div>
            </article>
            {year === WAR_FOLLOWS && (
              <div className={styles.war}>
                <p>{nb(warYears)}</p>
              </div>
            )}
          </Fragment>
        );
      })}

      {open !== null && (
        <Lightbox
          images={pictures}
          initialIndex={open}
          onClose={(index) => {
            setOpen(null);
            photos.current[index]?.focus();
          }}
        />
      )}
    </div>
  );
}
