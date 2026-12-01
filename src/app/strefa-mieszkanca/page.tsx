import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Strefa Mieszkańca",
  description:
    "Strefa Mieszkańca Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Zaloguj się, aby uzyskać dostęp do informacji o swoim lokalu.",
};

export default function StrefaMieszkancaPage() {
  return (
    <section className={styles.section} data-hide-footer>
      <div className={styles.imagePanel}>
        <Image
          src="/images/strefa-mieszkanca.jpg"
          alt="Budynek mieszkalny SBMPP"
          width={424}
          height={632}
          className={styles.heroImage}
          priority
        />
      </div>

      <div className={styles.cardPanel}>
        <div className={styles.card}>
          <p className={styles.cardText}>
            <span className={styles.greyText}>
              Dla osób, które wyraziły chęć dostępu do Strefy Mieszkańca
              i&nbsp;zostały zweryfikowane
            </span>
            , <strong>na adres mailowy przesłaliśmy dane do logowania.</strong>
          </p>

          <div className={styles.buttonWrap}>
            <a
              href="https://www.sb-mpp.lublin.pl/login.php"
              className={styles.loginButton}
              target="_blank"
              rel="noopener noreferrer"
            >
              Przejdź do logowania
            </a>
          </div>

          <p className={`${styles.cardText} ${styles.greyText}`}>
            Osoby zainteresowane uzyskaniem dostępu do tej funkcjonalności
            prosimy o kontakt z biurem Spółdzielni, telefon{" "}
            <strong className={styles.phone}>+ 81 532 84 43</strong> lub poczta
            elektroniczna{" "}
            <a href="mailto:sekretariat@sbmpp.lublin.pl">
              <strong>sekretariat@sbmpp.lublin.pl</strong>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
