"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { MapCredit } from "@/components/ui/MapCredit";
import { MapLabels } from "@/components/ui/MapLabels";
import { PaintedImage } from "@/components/ui/PaintedImage";
import { distantHouseIds, houses } from "@/lib/data/buildings";
import { historyMapLabels, historyMapViewBox, houseShapes } from "@/lib/data/map";
import { whenVisible } from "@/lib/paint";
import { nb } from "@/lib/typography";
import styles from "./HouseMap.module.css";

const FIRST_YEAR = 1925;
const LAST_YEAR = 2000;
const GROWTH_MS = 4200;
/** A tap this near to a house selects it, in units of the map */
const TAP_DISTANCE = 70;

const drawnHouses = houses.filter(({ id }) => houseShapes[id]);

/** Map of the houses. The houses light up in the order of the years when it enters the screen. */
export function HouseMap() {
  // The whole map is lit in the server HTML, for visitors without scripts
  const [year, setYear] = useState(LAST_YEAR);
  const [house, setHouse] = useState(houses[0]);
  const [marked, setMarked] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const growth = useRef(0);

  const grow = () => {
    cancelAnimationFrame(growth.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setYear(LAST_YEAR);
    setMarked(false);
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / GROWTH_MS));
      setYear(Math.floor(FIRST_YEAR + (LAST_YEAR - FIRST_YEAR) * progress));
      if (progress < 1) growth.current = requestAnimationFrame(step);
    };
    growth.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setYear(FIRST_YEAR);
    const stopWaiting = whenVisible(mapRef.current!, grow, { threshold: 0.4 });
    return () => {
      stopWaiting();
      cancelAnimationFrame(growth.current);
    };
  }, []);

  const select = (id: string) => {
    cancelAnimationFrame(growth.current);
    setYear(LAST_YEAR);
    setHouse(houses.find((other) => other.id === id)!);
    setMarked(true);
  };

  const selectNearest = (event: MouseEvent<SVGSVGElement>) => {
    const matrix = event.currentTarget.getScreenCTM()!.inverse();
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix);
    const distances = drawnHouses.map(({ id }) =>
      Math.hypot(houseShapes[id].x - point.x, houseShapes[id].y - point.y),
    );
    const nearest = Math.min(...distances);
    if (nearest < TAP_DISTANCE) select(drawnHouses[distances.indexOf(nearest)].id);
  };

  return (
    <>
      <div className={styles.wrap}>
        <div className={styles.frame} ref={mapRef}>
          <div className={styles.sheet}>
            <Image src="/images/mapa/domy.svg" alt="" width={1460} height={810} />
            <svg
              viewBox={historyMapViewBox}
              role="group"
              aria-label="Mapa domów Spółdzielni w centrum Lublina"
              onClick={selectNearest}
            >
              {drawnHouses.map(({ id, title, year: built }) => {
                const isSelected = marked && id === house.id;
                const className = [
                  styles.house,
                  built <= year && styles.lit,
                  isSelected && styles.selected,
                ];
                return (
                  <g
                    key={id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${title}, ${built}`}
                    aria-pressed={isSelected}
                    className={className.filter(Boolean).join(" ")}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" && event.key !== " ") return;
                      event.preventDefault();
                      select(id);
                    }}
                  >
                    <path className={styles.walls} d={houseShapes[id].fill} />
                    <path className={styles.outline} d={houseShapes[id].line} />
                  </g>
                );
              })}
              <MapLabels labels={historyMapLabels} />
            </svg>
          </div>
          <p className={styles.year} aria-hidden="true">
            {year}
          </p>
          <button type="button" className={styles.replay} onClick={grow}>
            Pokaż, jak rosła Spółdzielnia
          </button>
        </div>
        <div ref={cardRef} className={styles.card} aria-live="polite">
          <PaintedImage key={house.id} id={house.id} alt="" focus={house.focus} ratio={1.35} />
          <h3>{house.title}</h3>
          <p>{house.year}</p>
          <a href={`#${house.id}`}>Zobacz w historii</a>
        </div>
      </div>
      <div className={`container ${styles.distant}`}>
        <p>Dalej od biura:</p>
        {distantHouseIds.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              select(id);
              // On phones the card stands above these buttons, maybe outside the screen
              if (innerWidth >= 1000) return;
              const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
              cardRef.current?.scrollIntoView({
                block: "center",
                behavior: calm ? "instant" : "smooth",
              });
            }}
          >
            {nb(houses.find((other) => other.id === id)!.title)}
          </button>
        ))}
      </div>
      <div className={`container ${styles.credit}`}>
        <MapCredit />
      </div>
    </>
  );
}
