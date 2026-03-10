import styles from '../next.module.scss';
export default function About() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title1}>About Us</h1>
      <p className={styles.description}>This is the about page.</p>
    </main>
  );
}