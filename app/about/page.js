import styles from '../subpage.module.css';

export default function AboutPage() {
  return (
    <main className={styles.subpage}>
      <section className={styles.hero}>
        <p>About IK Plastic</p>
        <h1>Premium recycling, cleaner output and long-term industrial trust.</h1>
      </section>
      <section className={styles.grid}>
        <article>
          <h2>Company profile</h2>
          <p>IK PLASTIC is positioned as a leading plastic recycling and granule manufacturing company based in Kolkata, India, committed to premium-quality recycled materials with strong performance expectations.</p>
        </article>
        <article>
          <h2>Core focus</h2>
          <p>Sustainability, innovation, precision, rigorous quality control and dependable supply for manufacturers across India.</p>
        </article>
        <article>
          <h2>Product specialization</h2>
          <p>HDPE, PP, PPCP and LDPE granules produced with a cleaner, modern brand presentation.</p>
        </article>
      </section>
    </main>
  );
}
