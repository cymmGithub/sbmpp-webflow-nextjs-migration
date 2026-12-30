"use client";

import { officeHours } from "@/lib/data/contact";
import { officeState } from "@/lib/officeStatus";
import { useNow } from "./useNow";
import styles from "./OpeningHours.module.css";

export function OpeningHours() {
  const now = useNow();
  const todayRow = now ? officeState(now).todayRow : -1;

  return (
    <table className={styles.hours}>
      <caption className="visually-hidden">Godziny pracy biura</caption>
      <tbody>
        {officeHours.map(({ label, open, close }, i) => (
          <tr key={label} className={i === todayRow ? styles.today : undefined}>
            <th scope="row">{label}</th>
            <td>
              {open}:00–{close}:00
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
