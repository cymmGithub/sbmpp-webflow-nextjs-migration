import Link from "next/link";
import { address, boardEmail, officeEmail, officePhone } from "@/lib/data/contact";
import { nb } from "@/lib/typography";
import { aboutLinks, mainLinks, residentLink } from "./navigation";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <h2 className={styles.name}>
            Spółdzielnia Budowlano-Mieszkaniowa Pracowników Państwowych
          </h2>
          <p>{nb(`${address.street}, ${address.city}`)}</p>
        </div>
        <p className={styles.contacts}>
          <a href={officePhone.href}>{nb(officePhone.label)}</a>
          <a href={officeEmail.href}>{officeEmail.label}</a>
          <a href={boardEmail.href}>{boardEmail.label}</a>
        </p>
        <nav className={styles.links} aria-label="Stopka">
          {[...mainLinks, ...aboutLinks, residentLink].map(({ href, label }) => (
            <Link prefetch={false} key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <p className={styles.note}>
          {nb("Strona została wykonana z okazji Jubileuszu 100-lecia Spółdzielni. © SBMPP. ")}
          <a
            href="https://www.linkedin.com/in/przemyslawswiercz/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Autor strony
          </a>
        </p>
      </div>
    </footer>
  );
}
