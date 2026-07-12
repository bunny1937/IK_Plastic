"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

const stats = [
  { value: 500, suffix: "+", label: "Suppliers", type: "count" },
  { value: 100, suffix: "+", label: "Customers", type: "count" },
  { value: "PAN India", suffix: "", label: "Nationwide Reach", type: "text" },
  { value: "ISO", suffix: "", label: "9001:2015 / 14001:2015", type: "text" },
];
function CountUp({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame;
    const duration = 1400;
    const startTime = performance.now();

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(end * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [end]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.mediaLayer} />
      <div className={styles.overlay} />

      <div className={styles.heroInner}>
        <div className={styles.copyPanel}>
          <p className={styles.kicker}>
            Kolkata, India · Recycled plastic granules · Certified manufacturing
          </p>

          <h1 className={styles.title}>
            Recycled granules,
            <span> refined for modern manufacturing.</span>
          </h1>

          <p className={styles.sub}>
            Premium HDPE, PP, PPCP and LDPE granules engineered for consistency,
            sustainability and dependable industrial performance across India.
          </p>

          <div className={styles.actions}>
            <Link href="/contact" className={styles.primaryBtn}>
              Contact IK Plastic
            </Link>
          </div>
        </div>
        <div className={styles.statsBar}>
          {stats.map((item) => (
            <article key={item.label} className={styles.statItem}>
              <div className={styles.statTop}>
                {item.type === "count" ? (
                  <h2 className={styles.statValue}>
                    <CountUp end={item.value} suffix={item.suffix} />
                  </h2>
                ) : (
                  <h2 className={styles.statValue}>{item.value}</h2>
                )}
              </div>
              <p className={styles.statLabel}>{item.label}</p>
            </article>
          ))}
        </div>
        {/* <aside className={styles.sideCard}>
          <p className={styles.sideLabel}>Approved & Certified</p>
          <div className={styles.isoBlock}>
            <span className={styles.isoMain}>ISO</span>
            <span className={styles.isoSub}>9001:2015</span>
            <span className={styles.isoSub}>14001:2015</span>
          </div>
          <p className={styles.sideText}>
            Quality and environmental management standards aligned with premium
            recycled material production.
          </p>
        </aside> */}
      </div>
    </section>
  );
}
