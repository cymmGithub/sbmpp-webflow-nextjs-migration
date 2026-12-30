"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/ui/Lightbox";
import type { ContentBlock } from "@/lib/data/announcements";
import { parseInline } from "@/lib/data/richText";
import { nb } from "@/lib/typography";
import { imageSize } from "./imageSize";
import styles from "./page.module.css";

/* Inline emphasis as React elements; text is never parsed as HTML */
function renderInline(text = "") {
  return parseInline(text).map((segment, i) => {
    if (segment.bold) return <strong key={i}>{nb(segment.text)}</strong>;
    if (segment.italic) return <em key={i}>{nb(segment.text)}</em>;
    return nb(segment.text);
  });
}

export function ArticleContent({ title, content }: { title: string; content: ContentBlock[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const photos = useRef<(HTMLButtonElement | null)[]>([]);

  const images = content
    .filter((block) => block.type === "image")
    .map(({ src = "", alt = title }) => ({ src, alt, ...imageSize(src) }));

  const renderBlock = ({ type, text, src, alt, ordered, items = [] }: ContentBlock) => {
    if (type === "heading") return <h2>{renderInline(text)}</h2>;
    if (type === "paragraph") return <p>{renderInline(text)}</p>;

    if (type === "signature") {
      return (
        <p className={styles.signature}>
          {text?.split("\n").map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {renderInline(line)}
            </Fragment>
          ))}
        </p>
      );
    }

    if (type === "list") {
      const List = ordered ? "ol" : "ul";
      return (
        <List>
          {items.map((item, i) =>
            typeof item === "string" ? (
              <li key={i}>{renderInline(item)}</li>
            ) : (
              <li key={i}>
                {renderInline(item.text)}
                <List>
                  {item.items.map((nested, j) => (
                    <li key={j}>{renderInline(nested)}</li>
                  ))}
                </List>
              </li>
            ),
          )}
        </List>
      );
    }

    const index = images.findIndex((image) => image.src === src);
    const image = images[index];
    return (
      <figure>
        <button
          ref={(button) => {
            photos.current[index] = button;
          }}
          type="button"
          aria-label={`Powiększ zdjęcie: ${image.alt}`}
          style={{ maxWidth: image.width }}
          onClick={() => setOpen(index)}
        >
          <Image {...image} alt={image.alt} sizes="(min-width: 736px) 672px, 92vw" quality={90} />
        </button>
        {alt && <figcaption>{nb(alt)}</figcaption>}
      </figure>
    );
  };

  return (
    <div className={styles.text}>
      {content.map((block, i) => (
        <Fragment key={i}>{renderBlock(block)}</Fragment>
      ))}
      {open !== null && (
        <Lightbox
          images={images}
          initialIndex={open}
          onClose={(index) => {
            setOpen(null);
            photos.current[index]?.focus();
          }}
        />
      )}
    </div>
  );
}
