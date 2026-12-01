import type { Metadata } from "next";
import { Fragment } from "react";
import {
  radaNadzorcza,
  komisjaRewizyjna,
  zarzad,
} from "@/lib/data/organization";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Schemat Organizacyjny",
  description:
    "Schemat organizacyjny Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Rada Nadzorcza, Komisja Rewizyjna i Zarząd SBMPP.",
};

/* Column split of Rada Nadzorcza members, mirroring the original layout */
const radaColumns = [
  radaNadzorcza.slice(0, 3),
  radaNadzorcza.slice(3, 5),
  radaNadzorcza.slice(5, 7),
];

export default function SchematOrganizacyjnyPage() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.heading}>Schemat Organizacyjny</h1>
        </div>

        <div className={styles.chartBoard}>
          {/* Rada Nadzorcza */}
          <div className={styles.orgBox}>
            <div className={styles.boxHeading}>RADA&nbsp;NADZORCZA&nbsp;SBMPP</div>
            <div className={styles.membersGrid}>
              {radaColumns.map((column, c) => (
                <p key={c} className={styles.memberText}>
                  {column.map((member, i) => (
                    <Fragment key={member.name}>
                      {i > 0 && <br />}
                      <strong>{member.name}</strong> - {member.role}
                    </Fragment>
                  ))}
                </p>
              ))}

              <div />
              <div className={styles.komisjaBox}>
                <p className={styles.memberText}>
                  <strong className={styles.komisjaTitle}>
                    Komisja Rewizyjna Rady Nadzorczej
                  </strong>
                  {komisjaRewizyjna.map((member) => (
                    <Fragment key={member.name}>
                      <br />
                      {member.name} - {member.role}
                    </Fragment>
                  ))}
                </p>
              </div>
              <div />
            </div>
          </div>

          {/* Connector line */}
          <div className={styles.connector} aria-hidden="true" />

          {/* Zarząd */}
          <div className={styles.orgBox}>
            <div className={styles.boxHeading}>ZARZĄD SBMPP</div>
            <div className={styles.membersGrid}>
              {zarzad.map((member) => (
                <p key={member.name} className={styles.memberText}>
                  <strong>{member.name}</strong>
                  <br />
                  {member.role}
                  {member.details && (
                    <>
                      <br />
                      -----------
                      {member.details.split("\n").map((line) => (
                        <Fragment key={line}>
                          <br />
                          {line}
                        </Fragment>
                      ))}
                    </>
                  )}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
