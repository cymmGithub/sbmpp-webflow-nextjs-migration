"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { officeMapLabels, officeMapViewBox, officePoint } from "@/lib/data/map";
import { canPaint, paint, whenVisible } from "@/lib/paint";
import { MapLabels } from "./MapLabels";
import styles from "./OfficeMap.module.css";

/** Map drawn from OpenStreetMap data. The lines are there first, then the colors spread. */
export function OfficeMap() {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sheet = sheetRef.current!;
    if (!canPaint()) return;
    sheet.dataset.paint = "waiting";
    let stop = () => {};
    const image = sheet.querySelector<HTMLImageElement>("[data-color]")!;
    const stopWaiting = whenVisible(
      sheet.parentElement!,
      () => {
        stop = paint(sheet, { image, x: 0.62, y: 0.7, ms: 2200 });
      },
      { threshold: 0.3, rootMargin: "0px 0px -14% 0px" },
    );
    return () => {
      stopWaiting();
      stop();
      delete sheet.dataset.paint;
    };
  }, []);

  return (
    <div>
      <div
        className={styles.frame}
        role="img"
        aria-label="Mapa okolicy biura: ulice Narutowicza, Graniczna i Środkowa"
      >
        <div ref={sheetRef} className={styles.sheet}>
          <Image src="/images/mapa/biuro-linie.svg" alt="" width={1720} height={1200} />
          <Image
            src="/images/mapa/biuro-kolor.svg"
            alt=""
            width={1720}
            height={1200}
            className={styles.color}
            data-color
          />
          <svg className={styles.labels} viewBox={officeMapViewBox}>
            <MapLabels labels={officeMapLabels} />
            <g className={styles.office} transform={`translate(${officePoint.x} ${officePoint.y})`}>
              <path d="M0 -9 L-7 -19 H-33 V-43 H33 V-19 H7 Z" />
              <text y="-26">Biuro</text>
            </g>
          </svg>
        </div>
      </div>
      <p className={styles.source}>
        Mapa: ©{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
        >
          OpenStreetMap
        </a>
      </p>
    </div>
  );
}
