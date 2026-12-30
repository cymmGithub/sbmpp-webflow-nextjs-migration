"use client";

import { useEffect, useRef } from "react";
import { createHousePainter, whenVisible } from "@/lib/paint";
import { HouseImage, type HouseImageProps } from "./HouseImage";

/** A house that starts as a drawing and takes on color when it enters the screen */
export function PaintedImage(props: HouseImageProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { id } = props;

  useEffect(() => {
    const frame = ref.current!;
    const painter = createHousePainter(frame, id);
    if (!painter) return;
    const stopLoading = whenVisible(frame, painter.loadDrawing, { rootMargin: "800px 0px" });
    const stopWaiting = whenVisible(
      frame,
      () => painter.paint({ x: 0.25 + Math.random() * 0.5, y: 0.85 }),
      { threshold: 0.3, rootMargin: "0px 0px -14% 0px" },
    );
    return () => {
      stopLoading();
      stopWaiting();
      painter.destroy();
    };
  }, [id]);

  return <HouseImage ref={ref} {...props} />;
}
