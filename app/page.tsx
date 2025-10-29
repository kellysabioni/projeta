import Image from "next/image";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <div>
          <h1 className={styles.title}>Home</h1>
          <p className={styles.text}>Blá blá blá </p>
        </div>
      </main>
    </div>
  );
}
