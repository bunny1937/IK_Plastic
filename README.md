# IK Plastic

Official marketing website for **IK Plastic** — a recycling-led plastic granule manufacturing brand based in Kolkata, India. IK Plastic produces virgin-grade-equivalent recycled granules for manufacturers across India, backed by ISO 9001:2015 (quality management) and ISO 14001:2015 (environmental management) certification.

> Recycled granules, refined for modern manufacturing.

## About the brand

IK Plastic positions itself around three pillars: **responsible processing** (cleaner recycling systems with premium output), **reliable industrial supply** (continuity and consistency for manufacturers), and a **quality-backed approach** (ISO-certified, controlled production). The brand serves a pan-India network of 500+ suppliers and 100+ customers.

**Products:** HDPE Granules · PP Granules · PPCP Granules · LDPE Granules

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- CSS Modules + global CSS (no UI framework/library dependency)

## Project structure

```
app/
  layout.js          Root layout — header, nav, footer, metadata
  page.js             Home — hero, story, materials, principles, certifications, contact CTA
  about/page.js        About — company profile, focus, product specialization
  contact/page.js      Contact — phone/WhatsApp, email, socials, network stats
  globals.css / *.module.css

components/
  Hero.js              Home hero with animated stat counters
  Certifications.js    ISO certification block
  ContactSection.js     Contact details, socials, embedded Google Map
  MobileNav.js          Mobile hamburger nav drawer

public/
  logo.png, hero.webp, iso.jpeg
```

## Pages

| Route      | Description                                                  |
| ---------- | -------------------------------------------------------------|
| `/`        | Home — hero, materials, principles, certifications, contact   |
| `/about`   | Company profile and core focus                                |
| `/contact` | Contact details and social links                               |

## Links & references

- Phone / WhatsApp: [+91 99037 33849](https://wa.me/919903733849)
- Email: [Ikplastic2021@gmail.com](mailto:Ikplastic2021@gmail.com)
- Instagram: [@ikplastic__](https://www.instagram.com/ikplastic__)
- Facebook: [IK Plastic](https://www.facebook.com/share/18fzJciQo8/?mibextid=wwXIfr)
- YouTube: [@ikplastic6455](https://youtube.com/@ikplastic6455)
- Location: [Google Maps — IK Plastic, Kolkata](https://www.google.com/maps/search/?api=1&query=IK+PLASTIC+Kolkata)
- Certifications: ISO 9001:2015, ISO 14001:2015

## Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Build & run production:**

```bash
npm run build
npm start
```

## Contact

**IK Plastic**
Email: Ikplastic2021@gmail.com
Phone / WhatsApp: +91 99037 33849
