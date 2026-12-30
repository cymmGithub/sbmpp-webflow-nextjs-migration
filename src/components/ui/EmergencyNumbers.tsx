"use client";

import { emergencies, officePhone } from "@/lib/data/contact";
import { emergencyState } from "@/lib/officeStatus";
import { nb } from "@/lib/typography";
import { useNow } from "./useNow";
import styles from "./EmergencyNumbers.module.css";

function Numbers({ phones }: { phones: { label: string; href: string }[] }) {
  return (
    <div className={styles.numbers}>
      {phones.map(({ label, href }) => (
        <a key={href} href={href}>
          {nb(label)}
        </a>
      ))}
    </div>
  );
}

/** Every number is always visible. The text says only what the official hours say. */
export function EmergencyNumbers() {
  const now = useNow();
  const state = now && emergencyState(now);
  const { water, heating } = emergencies;

  return (
    <div className={styles.groups}>
      <div>
        <h3>{water.title}</h3>
        <p className={styles.who}>
          <span data-emergency-status>{nb(state ? state.text : water.hours)}</span>
          {state?.officeOpen && (
            <>
              {" "}
              <a className={styles.office} href={officePhone.href}>
                {nb(officePhone.label)}
              </a>
            </>
          )}
        </p>
        <Numbers phones={water.phones} />
      </div>
      <div>
        <h3>{heating.title}</h3>
        <p className={styles.who}>{nb(heating.hours)}</p>
        <Numbers phones={heating.phones} />
      </div>
    </div>
  );
}
