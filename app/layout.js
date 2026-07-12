import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import MobileNav from "components/MobileNav";

export const metadata = {
  title: "IK Plastic — Recycled Plastic Granules | Kolkata, India",
  description:
    "IK Plastic manufactures ISO-certified recycled plastic granules — HDPE, PP, PPCP & LDPE — supplying manufacturers across India with virgin-grade-equivalent quality from Kolkata.",
};

function MailIcon() {
  return (
    <svg
      width="16"
      height="16"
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

function Logo() {
  return (
    <Link href="/" className="siteLogo" aria-label="IK Plastic home">
      <span className="logoImgWrap">
        <Image
          src="/logo.png"
          alt="IK Plastic"
          width={80}
          height={40}
          className="logoHeaderImg"
        />
      </span>
      <span>
        <strong>IK PLASTIC</strong>
        <em>Recycled granules, redefined.</em>
      </span>
    </Link>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="siteHeader">
          <div className="shell headerInner">
            <Logo />
            <nav className="siteNav" aria-label="Primary navigation">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
            <MobileNav />
          </div>
        </header>
        <div id="main">{children}</div>
        <footer className="siteFooter">
          <div className="shell footerGrid">
            <div>
              <Logo />
              <p className="footerText">
                Recycling-led manufacturing brand supplying
                virgin-grade-equivalent granules to manufacturers across India.
              </p>
              <a href="mailto:Ikplastic2021@gmail.com" className="footerEmail">
                <MailIcon />
                Ikplastic2021@gmail.com
              </a>
            </div>
            <div>
              <p className="footerLabel">Pages</p>
              <div className="footerLinks">
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
              </div>
            </div>
          </div>
          <div className="shell footerBottom">
            <p>© {new Date().getFullYear()} IK Plastic. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
