import styles from "./Certifications.module.css";
import Image from "next/image";
export default function Certifications() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.label}>Approved &amp; Certified By</p>
          <h2>Quality verified at every stage of production.</h2>
          <p>
            IK PLASTIC holds ISO 9001:2015 for quality management systems and
            ISO 14001:2015 for environmental management — ensuring every granule
            batch meets international performance and sustainability standards.
          </p>
        </div>
        <div className={styles.badgeCol}>
          <div className={styles.isoWrap}>
            <Image
              src="/iso.jpeg"
              alt="ISO 9001:2015 & ISO 14001:2015 Certified"
              width={600}
              height={600}
              className={styles.isoImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
