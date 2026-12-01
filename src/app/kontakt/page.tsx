import type { Metadata } from "next";
import { Fragment } from "react";
import { ContactForm } from "@/components/ui/ContactForm";
import { EmailIcon } from "@/components/icons/EmailIcon";
import { PhoneIcon } from "@/components/icons/PhoneIcon";
import { officeHours, contactNumbers, emergencyNumbers, mapCoordinates } from "@/lib/data/contact";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Skontaktuj się ze spółdzielnią mieszkaniową SBMPP w Lublinie. Godziny pracy biura, numery telefonów, adresy e-mail oraz numery alarmowe dotyczące wody i prądu.",
};

export default function KontaktPage() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.sideContainer}>
          <h1 className={styles.heading}>Kontakt</h1>
          <p className={styles.paragraph}>
            Skontaktuj się z nami wypełniając formularz lub zadzwoń bezpośrednio,
            godziny pracy biura:
          </p>
          {officeHours.map((h) => (
            <div key={h.day} className={styles.hours}>
              <strong>{h.day}</strong>: {h.hours}
            </div>
          ))}

          <div className={styles.contactList}>
            {contactNumbers.map((c) => (
              <div key={c.value} className={styles.contactItem}>
                <div className={styles.iconWrapper}>
                  {c.icon === "email" ? (
                    <EmailIcon />
                  ) : c.icon === "phone" ? (
                    <PhoneIcon />
                  ) : (
                    <strong>{c.label}</strong>
                  )}
                </div>
                {c.href ? (
                  <a href={c.href} className={styles.contactLink}>
                    {c.value}
                  </a>
                ) : (
                  <span className={styles.contactLink}>{c.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className={styles.contactList}>
            <div className={styles.contactItem}>
              <strong className={styles.alarmTitle}>
                {emergencyNumbers.title}
              </strong>
            </div>
            {emergencyNumbers.sections.map((section, i) => (
              <Fragment key={i}>
                {section.title && (
                  <div
                    className={`${styles.alarmLine} ${
                      section.gold ? styles.alarmGold : ""
                    }`}
                  >
                    <strong>{section.title}</strong>
                  </div>
                )}
                {section.hours?.map((h) => (
                  <div key={h.day} className={styles.alarmLine}>
                    <strong>{h.day}:</strong> {h.hours}
                  </div>
                ))}
                {section.phones.map((p) => (
                  <div key={p.value} className={styles.contactItem}>
                    <div className={styles.iconWrapper}>
                      <PhoneIcon />
                    </div>
                    {p.href ? (
                      <a href={p.href} className={styles.contactLink}>
                        {p.value}
                      </a>
                    ) : (
                      <span className={styles.contactLink}>{p.value}</span>
                    )}
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </div>

        <div className={styles.formContainer}>
          <ContactForm active={Boolean(process.env.RESEND_API_KEY)} />
        </div>
      </div>

      <div className={`container ${styles.mapContainer}`}>
        <iframe
          src={`https://maps.google.com/maps?ll=${mapCoordinates.lat},${mapCoordinates.lng}&z=${mapCoordinates.zoom}&t=h&output=embed&hl=pl`}
          width="100%"
          height="400"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokalizacja SBMPP"
        />
      </div>
    </section>
  );
}
