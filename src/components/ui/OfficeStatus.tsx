"use client";

import { officeHours } from "@/lib/data/contact";
import { officeState } from "@/lib/officeStatus";
import { nb } from "@/lib/typography";
import { useNow } from "./useNow";
import styles from "./OfficeStatus.module.css";

/* Short enough for one line on a phone, so nothing moves when the state replaces it */
const officialHours = officeHours
  .map(({ short, open, close }) => `${short} ${open}–${close}`)
  .join(", ");

interface OfficeStatusProps {
  className?: string;
  /** The table of hours stands next to the state, so the server HTML does not repeat them */
  withTable?: boolean;
}

export function OfficeStatus({ className = "", withTable }: OfficeStatusProps) {
  const now = useNow();
  const state = now && officeState(now);
  const waiting = withTable ? "\u00a0" : nb(officialHours);

  return (
    <span className={`${state?.open ? styles.open : ""} ${className}`} data-office-status>
      {state ? nb(state.text) : waiting}
    </span>
  );
}
