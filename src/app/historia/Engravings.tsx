"use client";

import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import styles from "./page.module.css";

/* Each side engraving fills almost half of the screen. The files hold the color of the page
   (--color-near-black) instead of transparency, which halves their weight. */
const left = { src: "/images/historia/ryc-lewa.webp", width: 640, height: 892, sizes: "43vw" };
const right = { ...left, src: "/images/historia/ryc-prawa.webp", height: 882 };

/**
 * The engravings below the heading, for screens below 1000 px. They are the largest pictures on the
 * first screen of a phone, so the page asks for them early. Computers hide them, and a hidden lazy
 * picture never loads. In a server component the early request would also reach every page that
 * loads /historia in advance.
 */
export function Engravings() {
  for (const engraving of [left, right]) {
    const { src, srcSet, sizes } = getImageProps({ ...engraving, alt: "" }).props;
    preload(src, {
      as: "image",
      imageSrcSet: srcSet,
      imageSizes: sizes,
      media: "(max-width: 999px)",
      fetchPriority: "high",
    });
  }

  return (
    <div className={styles.engravings} aria-hidden="true">
      <Image {...left} alt="" />
      <Image src="/images/historia/kompas.webp" alt="" width={162} height={180} sizes="44px" />
      <Image {...right} alt="" />
    </div>
  );
}
