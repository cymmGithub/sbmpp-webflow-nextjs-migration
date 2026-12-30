"use client";

import { useNow } from "./useNow";
import styles from "./LiveStamp.module.css";

interface LiveStampProps {
  start: string;
  pastAtBuild: boolean;
  className?: string;
}

export function LiveStamp({ start, pastAtBuild, className = "" }: LiveStampProps) {
  const now = useNow();
  const past = now ? now.getTime() >= Date.parse(start) : pastAtBuild;

  return past ? <span className={`${styles.stamp} ${className}`}>Termin minął</span> : null;
}
