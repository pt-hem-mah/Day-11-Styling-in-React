import styles from "./Card.module.css";

export default function Card() {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>This is a CSS Module Card</h2>
    </div>
  );
}
