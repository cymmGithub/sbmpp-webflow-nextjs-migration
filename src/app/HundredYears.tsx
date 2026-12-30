"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HouseImage } from "@/components/ui/HouseImage";
import { createHousePainter, whenVisible } from "@/lib/paint";
import styles from "./HundredYears.module.css";

export interface Slide {
  /** Id of a house. The statute has a picture instead. */
  id?: string;
  picture?: { src: string; alt: string };
  name: string;
  year: number;
  text?: string;
  href: string;
  focus?: string;
}

/* The scale ends one year after the last house, so that its mark does not touch the end */
const FIRST_YEAR = 1925;
const SCALE_YEARS = 76;
const GAP = { from: 1933, to: 1960 };
const FIRST_HOUSE = 1;
/* The current house grows for 450 ms, see .slide in the CSS. The paint starts after that. */
const GROWTH = 450;

const percent = (years: number) => `${((years / SCALE_YEARS) * 100).toFixed(2)}%`;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/* Houses of the same year stand half a year apart, so that every house has its own mark */
function marksOf(slides: Slide[]): number[] {
  return slides.map(
    ({ year }, i) => year + 0.55 * slides.slice(0, i).filter((other) => other.year === year).length,
  );
}

export function HundredYears({ heading, slides }: { heading: string; slides: Slide[] }) {
  const [active, setActive] = useState(FIRST_HOUSE);
  const marks = useMemo(() => marksOf(slides), [slides]);
  const tapeRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const progressRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const tape = tapeRef.current!;
    const slider = sliderRef.current!;
    const items = [...tape.children] as HTMLElement[];
    const last = items.length - 1;
    const painters = items.map((item, i) => {
      const { id } = slides[i];
      return id ? createHousePainter(item.firstElementChild as HTMLElement, id) : null;
    });
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const signal = new AbortController();
    const listen = { signal: signal.signal };

    let current = -1;
    let near = false;
    let onScreen = false;
    let paintTimer = 0;
    let sliderHeld = false;

    /* ----- pictures ----- */
    const load = () => {
      if (!near) return;
      for (let i = current - 1; i <= current + 2; i++) {
        painters[i]?.loadDrawing();
        const image = items[i]?.querySelector("img");
        if (image && i < current + 2) image.loading = "eager";
      }
    };
    const paintCurrent = (delay: number, start = { x: 0.5, y: 0.75 }) => {
      clearTimeout(paintTimer);
      if (!onScreen) return;
      const painter = painters[current];
      paintTimer = window.setTimeout(() => painter?.paint({ ...start, ms: 1400 }), delay);
    };
    const activate = (index: number) => {
      if (index === current) return;
      current = index;
      setActive(index);
      load();
      painters.forEach((painter, i) => {
        if (i < index) painter?.showSepia();
        if (i > index) painter?.showDrawing();
      });
      paintCurrent(GROWTH);
    };

    /* ----- position ----- */
    const centreOf = (i: number) =>
      items[i].offsetLeft - (tape.clientWidth - items[i].offsetWidth) / 2;
    const goTo = (i: number) =>
      tape.scrollTo({
        left: centreOf(clamp(i, 0, last)),
        behavior: smooth ? "smooth" : "instant",
      });
    const sync = () => {
      const step = items[1].offsetLeft - items[0].offsetLeft;
      const position = clamp(tape.scrollLeft / step, 0, last);
      const left = Math.floor(position);
      const right = Math.min(left + 1, last);
      if (!sliderHeld) {
        slider.value = String(marks[left] + (marks[right] - marks[left]) * (position - left));
      }
      progressRef.current!.style.width = percent(Number(slider.value) - FIRST_YEAR);
      activate(Math.round(position));
    };
    let frame = 0;
    tape.addEventListener(
      "scroll",
      () => {
        frame ||= requestAnimationFrame(() => {
          frame = 0;
          sync();
        });
      },
      { passive: true, ...listen },
    );
    let width = 0;
    const centre = () => {
      // Phones send this event also when the address bar hides
      if (width === tape.clientWidth) return;
      width = tape.clientWidth;
      tape.scrollLeft = centreOf(current < 0 ? FIRST_HOUSE : current);
      sync();
    };
    centre();
    window.addEventListener("resize", centre, listen);

    /* ----- slider ----- */
    slider.addEventListener(
      "input",
      () => {
        sliderHeld = true;
        tape.dataset.moving = "";
        const year = Number(slider.value);
        const right = clamp(marks.findIndex((mark) => mark >= year), 1, last);
        const share = (year - marks[right - 1]) / (marks[right] - marks[right - 1]);
        const from = centreOf(right - 1);
        tape.scrollLeft = from + (centreOf(right) - from) * clamp(share, 0, 1);
      },
      listen,
    );
    slider.addEventListener(
      "change",
      () => {
        sliderHeld = false;
        delete tape.dataset.moving;
        const distance = marks.map((mark) => Math.abs(mark - Number(slider.value)));
        goTo(distance.indexOf(Math.min(...distance)));
      },
      listen,
    );
    /* Fast key presses count from the goal, not from the picture that the strip just passes */
    let goal = 0;
    let lastKey = 0;
    slider.addEventListener(
      "keydown",
      (event) => {
        const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
        const end = { Home: 0, End: last }[event.key];
        if (step === undefined && end === undefined) return;
        event.preventDefault();
        const from = event.timeStamp - lastKey < 800 ? goal : current;
        lastKey = event.timeStamp;
        goal = clamp(end ?? from + step!, 0, last);
        goTo(goal);
      },
      listen,
    );

    /* ----- mouse and tap ----- */
    let drag: { x: number; left: number } | null = null;
    let moved = 0;
    tape.addEventListener(
      "pointerdown",
      (event) => {
        moved = 0;
        if (event.pointerType === "mouse" && event.button === 0) {
          drag = { x: event.clientX, left: tape.scrollLeft };
        }
      },
      listen,
    );
    window.addEventListener(
      "pointermove",
      (event) => {
        if (!drag) return;
        const distance = event.clientX - drag.x;
        moved = Math.max(moved, Math.abs(distance));
        if (moved <= 5) return;
        tape.dataset.moving = "";
        tape.scrollLeft = drag.left - distance;
      },
      listen,
    );
    const release = () => {
      if (!drag) return;
      drag = null;
      if (moved <= 5) return;
      delete tape.dataset.moving;
      goTo(current);
    };
    window.addEventListener("pointerup", release, listen);
    window.addEventListener("pointercancel", release, listen);
    items.forEach((item, i) =>
      item.addEventListener(
        "click",
        (event) => {
          if (moved > 5) return;
          if (i !== current) return goTo(i);
          const painter = painters[i];
          // `detail` is 0 for the keyboard
          if (!painter || !event.detail) return;
          const box = item.getBoundingClientRect();
          painter.showDrawing();
          paintCurrent(0, {
            x: (event.clientX - box.left) / box.width,
            y: (event.clientY - box.top) / box.height,
          });
        },
        listen,
      ),
    );

    /* ----- start ----- */
    const stopLoading = whenVisible(
      tape,
      () => {
        near = true;
        load();
      },
      { rootMargin: "900px 0px" },
    );
    const stopWaiting = whenVisible(
      tape,
      () => {
        onScreen = true;
        paintCurrent(160);
      },
      { threshold: 0.45 },
    );

    return () => {
      signal.abort();
      stopLoading();
      stopWaiting();
      clearTimeout(paintTimer);
      cancelAnimationFrame(frame);
      painters.forEach((painter) => painter?.destroy());
    };
  }, [slides, marks]);

  const { id, name, year, text, href } = slides[active];

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{heading}</h2>
      <div ref={tapeRef} className={styles.tape} tabIndex={-1}>
        {slides.map((slide, i) => (
          <button
            key={slide.href}
            type="button"
            tabIndex={i === active ? 0 : -1}
            className={[styles.slide, i === active && styles.active, i < active && styles.earlier]
              .filter(Boolean)
              .join(" ")}
          >
            {slide.id && <HouseImage id={slide.id} alt={slide.name} focus={slide.focus} />}
            {slide.picture && (
              <span className={styles.statute}>
                <Image
                  src={slide.picture.src}
                  alt={slide.picture.alt}
                  fill
                  sizes="(min-width: 600px) 384px, 128px"
                />
              </span>
            )}
          </button>
        ))}
      </div>

      <div className={styles.caption} aria-live="polite">
        <h3>
          <span>{name}</span>
          {id && <b>{year}</b>}
        </h3>
        {text && <p>{text}</p>}
      </div>

      <div className={styles.years}>
        <div className={styles.track}>
          <i ref={progressRef} className={styles.progress} />
          {marks.map((mark) => (
            <i key={mark} className={styles.mark} style={{ left: percent(mark - FIRST_YEAR) }} />
          ))}
          <span
            className={styles.gap}
            style={{ left: percent(GAP.from - FIRST_YEAR), width: percent(GAP.to - GAP.from) }}
          >
            {GAP.to - GAP.from}&nbsp;lat przerwy
          </span>
        </div>
        <input
          ref={sliderRef}
          type="range"
          min={FIRST_YEAR}
          max={FIRST_YEAR + SCALE_YEARS}
          step="0.1"
          defaultValue={marks[FIRST_HOUSE]}
          aria-label="Rok budowy, domy Spółdzielni od 1925 do 2000 roku"
          aria-valuetext={`${name}, ${year}`}
        />
        <p className={styles.ends}>
          <span>1925</span>
          <span>2000</span>
        </p>
      </div>

      <Link className={`button ${styles.more}`} href={href}>
        Dowiedz się więcej
      </Link>
    </section>
  );
}
