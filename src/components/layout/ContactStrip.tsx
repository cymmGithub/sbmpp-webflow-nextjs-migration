"use client";

import { OfficeStatus } from "@/components/ui/OfficeStatus";
import { useNow } from "@/components/ui/useNow";
import { emergencies, officePhone } from "@/lib/data/contact";
import { emergencyState } from "@/lib/officeStatus";
import { nb } from "@/lib/typography";
import styles from "./ContactStrip.module.css";

/** Beige strip above the header, only on computers */
export function ContactStrip() {
  const now = useNow();
  const [water] = emergencies.water.phones;
  const [heating] = emergencies.heating.phones;

  return (
    <aside className={styles.strip} aria-label="Telefony i godziny biura">
      <div className={`container ${styles.row}`}>
        <p>
          <b>Biuro</b>
          <OfficeStatus />
          <a href={officePhone.href}>{nb(officePhone.label)}</a>
        </p>
        <p>
          <b className="text-red">Awaria wody lub prądu</b>
          <span>{now ? emergencyState(now).short : "pn.–pt. 15–7, dni wolne całą dobę"}</span>
          <a href={water.href}>{nb(water.label)}</a>
        </p>
        <p className={styles.heating}>
          <b className="text-red">Awaria ogrzewania</b>
          <span>LPEC, całą dobę</span>
          <a href={heating.href}>{heating.label}</a>
        </p>
      </div>
    </aside>
  );
}
