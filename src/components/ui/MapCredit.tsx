import styles from "./MapCredit.module.css";

export function MapCredit() {
  return (
    <p className={styles.credit}>
      Mapa:{" "}
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
        ©&nbsp;OpenStreetMap
      </a>
    </p>
  );
}
