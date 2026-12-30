import type { Metadata } from "next";
import { boardEmail } from "@/lib/data/contact";
import { komisjaRewizyjna, radaNadzorcza, zarzad, type Member } from "@/lib/data/organization";
import { nb } from "@/lib/typography";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Rada i Zarząd",
  description:
    "Schemat organizacyjny Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Rada Nadzorcza, Komisja Rewizyjna i Zarząd SBMPP.",
};

function Members({ members }: { members: Member[] }) {
  return (
    <ul className={styles.members}>
      {members.map(({ name, role, details }) => (
        <li key={name}>
          <b>{name}</b>
          <span>{role}</span>
          {details && <small>{nb(details)}</small>}
        </li>
      ))}
    </ul>
  );
}

export default function RadaIZarzadPage() {
  return (
    <div className="container container-narrow page">
      <h1>Rada i&nbsp;Zarząd</h1>
      <div className={styles.board}>
        <section className={styles.box}>
          <h2>Rada Nadzorcza SBMPP</h2>
          <Members members={radaNadzorcza} />
          <div className={styles.committee}>
            <h3>Komisja Rewizyjna Rady Nadzorczej</h3>
            <Members members={komisjaRewizyjna} />
          </div>
        </section>
        <div className={styles.connector} aria-hidden="true" />
        <section className={styles.box}>
          <h2>Zarząd SBMPP</h2>
          <Members members={zarzad} />
          <p className={styles.email}>
            <a href={boardEmail.href}>{boardEmail.label}</a>
          </p>
        </section>
      </div>
    </div>
  );
}
