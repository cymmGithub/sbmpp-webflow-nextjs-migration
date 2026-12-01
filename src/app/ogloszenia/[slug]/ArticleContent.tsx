"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Announcement, ContentBlock } from "@/lib/data/announcements";
import { parseInline } from "@/lib/data/richText";
import { Lightbox } from "@/components/ui/Lightbox";
import styles from "./page.module.css";

/* Intrinsic pixel sizes, so images keep their real aspect ratio and reserve space before load.
   Files missing here fall back to FALLBACK_SIZE; CSS `height: auto` still corrects the ratio on load. */
const IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  "/images/ogloszenia/walne-zgromadzenie.jpg": { width: 700, height: 525 },
  "/images/ogloszenia/jubileusz-100.jpg": { width: 1920, height: 1215 },
  "/images/ogloszenia/zyczenia-2026.jpg": { width: 1200, height: 655 },
  "/images/ogloszenia/lublin-lata-20.png": { width: 835, height: 535 },
  "/images/ogloszenia/powojenny-lublin.jpg": { width: 1280, height: 862 },
};
const FALLBACK_SIZE = { width: 1200, height: 800 };
const imageSize = (src: string) => IMAGE_SIZES[src] ?? FALLBACK_SIZE;

/* Inline emphasis as React elements; text is never parsed as HTML */
function renderInline(text = "") {
  return parseInline(text).map((segment, i) => {
    if (segment.bold) return <strong key={i}>{segment.text}</strong>;
    if (segment.italic) return <em key={i}>{segment.text}</em>;
    return segment.text;
  });
}

interface ArticleContentProps {
  article: Announcement;
  relatedArticles: Announcement[];
}

interface LightboxState {
  open: boolean;
  index: number;
}

export function ArticleContent({ article, relatedArticles }: ArticleContentProps) {
  const [lightbox, setLightbox] = useState<LightboxState>({ open: false, index: 0 });

  /* Collect all images from content blocks for lightbox navigation */
  const contentImages = article.content
    .filter((block): block is ContentBlock & { src: string; alt: string } => block.type === "image" && !!block.src)
    .map((block) => ({
      src: block.src,
      alt: block.alt || article.title,
      ...imageSize(block.src),
    }));

  const openLightbox = (imageIndex: number) => {
    setLightbox({ open: true, index: imageIndex });
  };

  /* Track image index across the content blocks */
  let imageCounter = 0;

  return (
    <section className={styles.section}>
      <div className="container">
        {/* Article Header: title, then description and date, above the banner as on live */}
        <div className={styles.articleHeader}>
          <h1 className={styles.articleTitle}>{article.title}</h1>
          <div className={styles.articleIntro}>
            <p className={styles.articleDescription}>{article.description}</p>
            <p className={styles.articleDate}>{article.date}</p>
          </div>
        </div>

        {/* Banner */}
        <div className={styles.bannerWrapper}>
          <Image
            src={article.bannerImage}
            alt={article.title}
            {...imageSize(article.bannerImage)}
            className={styles.bannerImage}
            sizes="(max-width: 767px) 100vw, (max-width: 991px) 600px, 840px"
            quality={90}
            priority
          />
        </div>

        {/* Article Body */}
        <div className={styles.content}>
          {article.content.map((block, i) => {
            if (block.type === "heading") {
              return (
                <h4 key={i} className={styles.contentHeading}>
                  {renderInline(block.text)}
                </h4>
              );
            }

            if (block.type === "paragraph") {
              return (
                <p key={i} className={styles.contentParagraph}>
                  {renderInline(block.text)}
                </p>
              );
            }

            if (block.type === "list" && block.items) {
              const items = block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ));
              return block.ordered ? (
                <ol key={i} start={block.start} className={styles.contentList}>
                  {items}
                </ol>
              ) : (
                <ul key={i} className={styles.contentList}>
                  {items}
                </ul>
              );
            }

            if (block.type === "image" && block.src) {
              const currentImageIndex = imageCounter;
              imageCounter++;
              const size = imageSize(block.src);
              return (
                <figure key={i} className={styles.contentFigure}>
                  <Image
                    src={block.src}
                    alt={block.alt || article.title}
                    {...size}
                    sizes="(max-width: 767px) 80vw, (max-width: 991px) 480px, 672px"
                    quality={90}
                    style={{ maxWidth: size.width }}
                    className={styles.contentImage}
                    onClick={() => openLightbox(currentImageIndex)}
                  />
                  {block.alt && (
                    <figcaption className={styles.contentCaption}>{block.alt}</figcaption>
                  )}
                </figure>
              );
            }

            return null;
          })}
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className={styles.relatedSection}>
            <h3 className={styles.relatedHeading}>Pozostałe ogłoszenia</h3>
            <div className={styles.relatedGrid}>
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/ogloszenia/${related.slug}`}
                  className={styles.relatedCard}
                >
                  <div className={styles.relatedImageWrapper}>
                    <Image
                      src={related.bannerImage}
                      alt={related.title}
                      fill
                      className={styles.relatedImage}
                      sizes="(max-width: 479px) 100vw, (max-width: 991px) 50vw, 440px"
                      quality={90}
                    />
                  </div>
                  <div className={styles.relatedBody}>
                    <span className={styles.relatedDate}>{related.date}</span>
                    <h4 className={styles.relatedTitle}>{related.title}</h4>
                    <p className={styles.relatedDescription}>{related.description}</p>
                    <span className={styles.relatedButton}>
                      Przejdź
                      {/* live's arrow_outward icon */}
                      <svg
                        className={styles.relatedArrow}
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          d="M6.5 5.5V7.5H15.09L5.5 17.09L6.91 18.5L16.5 8.91V17.5H18.5V5.5H6.5Z"
                          fill="#333333"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {lightbox.open && contentImages.length > 0 && (
        <Lightbox
          images={contentImages}
          initialIndex={lightbox.index}
          onClose={() => setLightbox({ open: false, index: 0 })}
        />
      )}
    </section>
  );
}
