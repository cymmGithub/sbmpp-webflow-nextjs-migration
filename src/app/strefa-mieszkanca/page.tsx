import type { Metadata } from "next";
import { PaintedImage } from "@/components/ui/PaintedImage";
import { officeEmail, officePhone } from "@/lib/data/contact";
import { nb } from "@/lib/typography";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Strefa Mieszkańca",
  description:
    "Strefa Mieszkańca Spółdzielni Budowlano-Mieszkaniowej Pracowników Państwowych w Lublinie. Zaloguj się, aby uzyskać dostęp do informacji o swoim lokalu.",
};

export default function StrefaMieszkancaPage() {
  return (
    <div className={styles.zone}>
      <div className={styles.cardSide}>
        <div className={styles.card}>
          <h1>Strefa mieszkańca</h1>
          <p>
            {nb("Dla osób, które wyraziły chęć dostępu i zostały zweryfikowane. ")}
            <b>
              Dane do logowania wysłaliśmy <span className={styles.word}>e-mailem.</span>
            </b>
          </p>
          <a
            className={`button ${styles.login}`}
            href="https://www.sb-mpp.lublin.pl/login.php"
            target="_blank"
            rel="noopener noreferrer"
          >
            Przejdź do logowania
          </a>
          <p className={styles.small}>Otworzy się strona sb-mpp.lublin.pl</p>
          <div className="double-rule" />
          <p>Nie masz jeszcze dostępu? Zgłoś się do biura:</p>
          <p className={styles.contacts}>
            <a href={officePhone.href}>{nb(officePhone.label)}</a>
            <a href={officeEmail.href}>{officeEmail.label}</a>
          </p>
        </div>
      </div>
      <div className={styles.photoSide}>
        <figure className={styles.photo}>
          <PaintedImage
            id="solna-5"
            alt="Dom Spółdzielni przy ul. Solnej 5"
            focus="50% 30%"
            ratio={1.08}
            plainEdge
          />
        </figure>
      </div>
    </div>
  );
}
