import styles from "./ContactSection.module.css";

const SOCIALS = [
  {
    label: "@ikplastic__",
    href: "https://www.instagram.com/ikplastic__?igsh=NGl2aWVhdmMxcGtn",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
    color: "#C13584",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/18fzJciQo8/?mibextid=wwXIfr",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
    color: "#1877F2",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@ikplastic6455?si=xdGi1GhfWlrGlfWt",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58a2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon
          points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
          fill="white"
        />
      </svg>
    ),
    color: "#FF0000",
  },
  {
    label: "Ikplastic2021@gmail.com",
    href: "mailto:Ikplastic2021@gmail.com",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <polyline points="22,4 12,13 2,4" />
      </svg>
    ),
    color: "#517a4b",
  },
];

export default function ContactSection() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.inner}>
        <div className={styles.info}>
          <p className={styles.label}>Get in touch</p>
          <h2>Let's build something better together.</h2>
          <p>
            IK PLASTIC supplies virgin-grade-equivalent recycled granules to
            manufacturers all over India. Reach out directly to discuss bulk
            requirements, grades or partnerships.
          </p>
          <div className={styles.details}>
            <div className={styles.detailRow}>
              <span className={styles.icon}>📞</span>
              <div>
                <p className={styles.detailLabel}>Phone / WhatsApp</p>
                <a href="tel:+919903733849" className={styles.detailValue}>
                  +91 99037 33849
                </a>
              </div>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.icon}>✉️</span>
              <div>
                <p className={styles.detailLabel}>Email</p>
                <a
                  href="mailto:Ikplastic2021@gmail.com"
                  className={styles.detailValue}
                >
                  Ikplastic2021@gmail.com
                </a>
              </div>
            </div>
          </div>
          <div className={styles.socialBar}>
            {SOCIALS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel={
                  s.href.startsWith("mailto")
                    ? undefined
                    : "noopener noreferrer"
                }
                className={styles.socialChip}
                title={s.label}
                style={{ "--chip-color": s.color }}
              >
                <span className={styles.socialIcon}>{s.icon}</span>
                <span className={styles.socialLabel}>{s.label}</span>
              </a>
            ))}
          </div>
        </div>
        <div className={styles.mapWrap}>
          <iframe
            title="IK Plastic location"
            src="https://maps.google.com/maps?q=IK+Plastic+Kolkata&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className={styles.mapOverlay}>
            <a
              href="https://www.google.com/maps/search/?api=1&query=IK+PLASTIC+Kolkata"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapBtn}
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
