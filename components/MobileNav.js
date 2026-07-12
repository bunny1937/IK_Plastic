"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        className="hamburger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="hamburgerBar" />
        <span className="hamburgerBar" />
        <span className="hamburgerBar" />
      </button>
      {open && (
        <div className="mobileDrawer" onClick={close}>
          <nav className="mobileNavLinks" onClick={(e) => e.stopPropagation()}>
            <Link href="/" onClick={close}>
              Home
            </Link>
            <Link href="/about" onClick={close}>
              About
            </Link>

            <Link href="/contact" onClick={close}>
              Contact
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
