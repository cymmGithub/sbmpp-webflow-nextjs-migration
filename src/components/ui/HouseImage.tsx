import Image from "next/image";
import { forwardRef, type CSSProperties } from "react";
import styles from "./HouseImage.module.css";

export interface HouseImageProps {
  /** Id of a house from buildings.ts */
  id: string;
  alt: string;
  /** Part of the photo that stays in the frame */
  focus?: string;
  /** Aspect ratio of the frame */
  ratio?: number;
  /** Dark lines for a white page */
  ink?: boolean;
  /** Straight edges instead of paint edges */
  plainEdge?: boolean;
}

/**
 * A photo of a house with its drawing below it. The plain photo is the default: everything that
 * hides it stands behind conditions in the CSS. createHousePainter() in paint.ts adds the paint.
 */
export const HouseImage = forwardRef<HTMLSpanElement, HouseImageProps>(function HouseImage(
  { id, alt, focus = "50% 50%", ratio = 1.25, ink, plainEdge },
  ref,
) {
  const className = [styles.frame, ink && styles.ink, plainEdge && styles.plainEdge];
  return (
    <span
      ref={ref}
      className={className.filter(Boolean).join(" ")}
      style={{ "--focus": focus, "--ratio": ratio } as CSSProperties}
    >
      <span className={styles.drawing} />
      <Image
        src={`/images/domy/${id}.webp`}
        alt={alt}
        fill
        sizes="(min-width: 1000px) 640px, (min-width: 600px) 92vw, 240px"
        className={styles.photo}
      />
    </span>
  );
});
