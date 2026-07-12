import styles from "../subpage.module.css";

export const metadata = {
  title: "Contact – IK Plastic",
  description: "Get in touch with IK Plastic for recycled granule enquiries.",
};

function PhoneIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22,4 12,13 2,4" />
    </svg>
  );
}
function WaIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.849L.057 23.882l6.186-1.447A11.946 11.946 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.886 0-3.655-.518-5.176-1.42l-.371-.22-3.675.859.904-3.567-.241-.387A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  );
}
function IgIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FbIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function YtIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58a2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main className={styles.subpage}>
      <section className={styles.hero}>
        <p>Contact</p>
        <h1>Let's talk granules.</h1>
      </section>

      <section className={styles.grid}>
        <article>
          <span className={styles.contactIcon} style={{ color: "#25D366" }}>
            <WaIcon />
          </span>
          <h2>WhatsApp / Phone</h2>
          <a
            href="https://wa.me/919903733849"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}
          >
            +91 99037 33849
          </a>
          <p>Available for bulk enquiries, pricing, and supply queries.</p>
        </article>

        <article>
          <span className={styles.contactIcon}>
            <MailIcon />
          </span>
          <h2>Email</h2>
          <a
            href="mailto:Ikplastic2021@gmail.com"
            className={styles.contactLink}
          >
            Ikplastic2021@gmail.com
          </a>
          <p>
            Send detailed enquiries, samples requests, or partnership proposals.
          </p>
        </article>

        <article>
          <span className={styles.contactIcon} style={{ color: "#E1306C" }}>
            <IgIcon />
          </span>
          <h2>Instagram</h2>

          <a
            href="https://www.instagram.com/ikplastic__"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}
          >
            @ikplastic__
          </a>
          <p>Follow for product updates and factory floor content.</p>
        </article>

        <article>
          <span className={styles.contactIcon} style={{ color: "#1877F2" }}>
            <FbIcon />
          </span>
          <h2>Facebook</h2>
          <a
            href="https://www.facebook.com/share/18fzJciQo8/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}
          >
            IK Plastic
          </a>
          <p>Connect on Facebook for news and announcements.</p>
        </article>

        <article>
          <span className={styles.contactIcon} style={{ color: "#FF0000" }}>
            <YtIcon />
          </span>
          <h2>YouTube</h2>
          <a
            href="https://youtube.com/@ikplastic6455"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}
          >
            @ikplastic6455
          </a>
          <p>Watch our recycling process and product quality videos.</p>
        </article>

        <article>
          <span
            className={styles.contactIcon}
            style={{ color: "var(--accent)" }}
          >
            <PhoneIcon />
          </span>
          <h2>India-wide Network</h2>
          <p>
            500+ suppliers · 100+ customers · pan-India supply chain. ISO
            9001:2015 &amp; ISO 14001:2015 certified quality on every batch.
          </p>
        </article>
      </section>
    </main>
  );
}
