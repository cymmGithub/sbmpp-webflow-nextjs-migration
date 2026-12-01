export interface InlineSegment {
  text: string;
  bold?: boolean;
  italic?: boolean;
}

/*
 * Inline emphasis inside article text: `**bold**` and `_italic_`.
 * `_` only counts at word boundaries, so snake_case and file names stay
 * literal. No nesting; unmatched markers render as plain characters.
 * No regex lookbehind: this ships to the browser and older Safari rejects it.
 */
const INLINE_PATTERN = /\*\*(.+?)\*\*|_(.+?)_(?![\p{L}\p{N}_])/gu;
const WORD_CHAR = /[\p{L}\p{N}_]/u;

export function parseInline(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  const pattern = new RegExp(INLINE_PATTERN);
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text))) {
    const [whole, bold, italic] = match;
    // An opening `_` inside a word is not a marker: retry one character later
    if (italic !== undefined && WORD_CHAR.test(text.charAt(match.index - 1))) {
      pattern.lastIndex = match.index + 1;
      continue;
    }
    if (match.index > last) segments.push({ text: text.slice(last, match.index) });
    segments.push(bold !== undefined ? { text: bold, bold: true } : { text: italic, italic: true });
    last = match.index + whole.length;
  }

  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}
