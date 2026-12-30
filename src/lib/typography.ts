const NBSP = "\u00a0";
const STREETS =
  "Narutowicza|Solna|Solnej|Chopina|Graniczna|Granicznej|Okopowa|Orla|Konopnicka|Środkowa|Uniwersytecka|Skłodowskiej|Godebskiego|Kalinowszczyzna";

/**
 * Polish typography: a line never ends after a one-letter word, inside a number,
 * or between a street and its number.
 */
export function nb(text: string): string {
  return text
    .replace(/(^|[\s(„])([wziouaWZIOUA]) (?=\S)/g, `$1$2${NBSP}`)
    .replace(/(\s[wziouaWZIOUA]) (?=\S)/g, `$1${NBSP}`)
    .replace(/(\d) (r\.|zł|proc\.|stron|mieszka|lat|metrów|czerwca|roku)/g, `$1${NBSP}$2`)
    .replace(/(^|[\s(„])(ul\.|nr|godz\.|§|dr|inż\.|do|od|po|na|we) (?=[\d„A-ZŁŚŻ])/g, `$1$2${NBSP}`)
    .replace(/(\d) (?=\d)/g, `$1${NBSP}`)
    .replace(new RegExp(`(${STREETS}) (?=\\d)`, "g"), `$1${NBSP}`);
}

/** 1 strona, 2 strony, 5 stron */
export function pageCount(count: number): string {
  if (count === 1) return `1${NBSP}strona`;
  const few = [2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100);
  return `${count}${NBSP}${few ? "strony" : "stron"}`;
}
