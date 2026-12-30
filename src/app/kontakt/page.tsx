import type { Metadata } from "next";
import { CallOffice } from "@/components/ui/CallOffice";
import { ContactForm } from "@/components/ui/ContactForm";
import { EmergencyNumbers } from "@/components/ui/EmergencyNumbers";
import { OfficeMap } from "@/components/ui/OfficeMap";
import { OfficeStatus } from "@/components/ui/OfficeStatus";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { PaintedBox } from "@/components/ui/PaintedBox";
import { PaintedImage } from "@/components/ui/PaintedImage";
import { address, departments, routeUrl } from "@/lib/data/contact";
import { nb } from "@/lib/typography";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Skontaktuj się ze spółdzielnią mieszkaniową SBMPP w Lublinie. Godziny pracy biura, numery telefonów, adresy e-mail oraz numery alarmowe dotyczące wody i prądu.",
};

export default function KontaktPage() {
  return (
    <>
      <div className={`container ${styles.contact}`}>
        <div className={styles.numbers}>
          <header>
            <h1>Kontakt</h1>
            <p className="lead">Zadzwoń, przyjdź albo napisz do nas.</p>
          </header>
          <PaintedBox className={styles.box}>
            <h2>Biuro</h2>
            <p className={styles.status}>
              <OfficeStatus withTable />
            </p>
            <CallOffice />
            <OpeningHours />
          </PaintedBox>
          <section className={`box ${styles.box}`}>
            <h2 className="text-red">Telefony alarmowe</h2>
            <EmergencyNumbers />
          </section>
          <section className={`box ${styles.box} ${styles.departments}`}>
            <h2>Działy</h2>
            <dl>
              {departments.map(({ name, links = [], fax }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    {links.map(({ label, href }) => (
                      <a key={href} href={href}>
                        {nb(label)}
                      </a>
                    ))}
                    {fax && <span>{nb(fax)}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <section className={styles.write}>
          <h2>Napisz do nas</h2>
          <ContactForm active={Boolean(process.env.RESEND_API_KEY)} />
        </section>
      </div>

      <section className={`container ${styles.directions}`}>
        <div className="section-head">
          <h2>{nb(address.street)}</h2>
          <a href={routeUrl} target="_blank" rel="noopener noreferrer">
            Wyznacz trasę
          </a>
        </div>
        <div className="double-rule" />
        <div className={styles.place}>
          <OfficeMap />
          <figure>
            <PaintedImage id="graniczna-23" alt="Dom przy ul. Granicznej 23" ratio={1.02} ink />
            <figcaption>{nb("Szukaj tego domu. Biuro Spółdzielni jest w środku.")}</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
