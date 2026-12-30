/* Intrinsic pixel sizes, so images keep their real aspect ratio and reserve space before load.
   Files missing here fall back to FALLBACK_SIZE; CSS `height: auto` still corrects the ratio on load. */
const IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  "/images/ogloszenia/jubileusz-100.jpg": { width: 1920, height: 1215 },
  "/images/ogloszenia/zyczenia-2026.jpg": { width: 1200, height: 655 },
  "/images/ogloszenia/lublin-lata-20.png": { width: 835, height: 535 },
  "/images/ogloszenia/powojenny-lublin.jpg": { width: 1280, height: 862 },
};
const FALLBACK_SIZE = { width: 1200, height: 800 };

export const imageSize = (src: string) => IMAGE_SIZES[src] ?? FALLBACK_SIZE;
