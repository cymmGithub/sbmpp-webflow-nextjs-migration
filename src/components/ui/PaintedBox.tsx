"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { canPaint, paint } from "@/lib/paint";
import styles from "./PaintedBox.module.css";

interface PaintedBoxProps {
  children: ReactNode;
  className?: string;
  /** Milliseconds before the paint starts */
  delay?: number;
}

/** A beige box whose color spreads from its upper edge. It is beige at once if painting is not possible. */
export function PaintedBox({ children, className = "", delay = 250 }: PaintedBoxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current!;
    if (!canPaint()) return;
    let stop = () => {};
    box.dataset.paint = "waiting";
    const timer = setTimeout(() => {
      const color = getComputedStyle(box).getPropertyValue("--color-tan").trim();
      stop = paint(box, { color, y: 0, ms: 1700 });
    }, delay);
    return () => {
      clearTimeout(timer);
      stop();
      delete box.dataset.paint;
    };
  }, [delay]);

  return (
    <div ref={ref} className={`box ${styles.painted} ${className}`}>
      {children}
    </div>
  );
}
