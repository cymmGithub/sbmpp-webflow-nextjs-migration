import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.container}>
      <h1 className={styles.code}>404</h1>
      <h2 className={styles.title}>Nie znaleziono</h2>
      <p className={styles.message}>Strona której szukasz nie istnieje</p>
      <Link href="/" className={styles.link}>
        Strona główna
      </Link>
    </div>
  );
}
