import Image from "next/image";
import Link from "next/link";
import Hero from "../components/Hero";
import Certifications from "../components/Certifications";
import ContactSection from "../components/ContactSection";
import styles from "./page.module.css";

const materials = [
  "HDPE Granules",
  "PP Granules",
  "PPCP Granules",
  "LDPE Granules",
];

const principles = [
  {
    title: "Responsible processing",
    text: "Material recycling with cleaner systems, better process discipline and premium output expectations.",
  },
  {
    title: "Reliable industrial supply",
    text: "Built for manufacturers who need continuity, consistency and confidence in every order cycle.",
  },
  {
    title: "Quality-backed approach",
    text: "ISO-approved and certified manufacturing trust with controlled production standards.",
  },
];

export default function Home() {
  return (
    <main className={styles.home}>
      <Hero />

      <section className={styles.storyBlock}>
        <div>
          <p className={styles.label}>About the brand</p>
          <h2>
            Environmental responsibility meets industrial-grade material
            performance.
          </h2>
        </div>
        <div>
          <p>
            IK PLASTIC is a modern recycling manufacturer from Kolkata, focused
            on producing premium-quality recycled granules that match the
            performance of virgin-grade material for top plastic product
            manufacturers across India.
          </p>
          <p>
            With strong focus on sustainability, innovation and precision, every
            batch is backed by internationally recognized certifications.
          </p>
        </div>
      </section>

      <section className={styles.visualNarrative}>
        <div className={styles.rightPanel}>
          <p className={styles.label}>Materials</p>
          <h2>A cleaner product story for recycled granules.</h2>
          <div className={styles.materialGrid}>
            {materials.map((item, index) => (
              <article key={item}>
                <span>0{index + 1}</span>
                <h3>{item}</h3>
                <p>
                  Structured for better consistency, scalable output and
                  dependable manufacturing application.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.principlesSection}>
        <div className={styles.sectionHead}>
          <p className={styles.label}>Why it works</p>
          <h2>Designed around trust, reach and sustainability.</h2>
        </div>
        <div className={styles.principlesGrid}>
          {principles.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Certifications />
      <ContactSection />

      <section className={styles.ctaSection}>
        <div>
          <p className={styles.label}>All over India</p>
          <h2>
            For buyers, suppliers and manufacturing partners looking for a more
            dependable recycling-led material source.
          </h2>
        </div>
        <a href="tel:+919903733849" className={styles.ctaButton}>
          Call now: +91 99037 33849
        </a>
      </section>
    </main>
  );
}
