# Vayuvya Defence — Official Website

Next.js 16 (App Router) + Tailwind CSS v4 + Three.js + GSAP + Lenis website for **Vayuvya Defence** (*Vayuvya Raksha Systems Pvt. Ltd.*).

## Tech Stack
- **Next.js 16 (App Router)** with TypeScript
- **Tailwind CSS v4** (`src/app/globals.css`)
- **Three.js** (`src/lib/vayuGlb.ts`) loading CAD `.glb` models (`public/models/vayu100.glb`, `vayu250.glb`, `vayu400.glb`) with custom studio HDRI reflections
- **GSAP + ScrollTrigger & Lenis** smooth scrolling (`src/components/LenisScrollManager.tsx`)
- **Nodemailer / FormSubmit** for `/api/enquiry/` and `/api/contact/`

## Routes
- `/` — Wind-tunnel 3D CAD hero, 8-component anatomy callouts, KPIs & marquee, Vayu Series index
- `/about/` — Identity, mission & vision, core values, DRDO/ISRO/GTRE marks, Leadership & Key Investors & Advisors
- `/products/` — Live 3D Autoplay showcase, PDF Datasheet downloads, Skycube 1U–3U CubeSat
- `/products/100n/`, `/products/250n/`, `/products/400n/` — Full PDF specs, interactive 3D CAD inspector with Exploded View, PDF download, and Quote CTA
- `/products/skycube/` — Skycube CubeSat platform
- `/enquiry/` — Product Enquiry quote form (Company, Product + "Other" custom field, Quantity, Use Case, End User, Country, Contact details, Timeline, Notes)
- `/news/` & `/news/[slug]/` — Press coverage, clipping modals, milestones
- `/gallery/` — Categorized 37-plate gallery with carousel & lightbox
- `/careers/` — Open roles & 6-month internship tracks
- `/contact/` — Direct contact form, Bengaluru HQ details, partnership opportunities

## Deploying to GitHub & Vercel
1. Upload this repository folder to GitHub (excluding `node_modules/`, `.next/`, and `.env.local`).
2. Import the GitHub repository in **Vercel** (`Framework Preset: Next.js`, default `npm run build` command).
3. *(Optional for server-side Gmail SMTP delivery)* In Vercel **Project Settings → Environment Variables**, add:
   - `ENQUIRY_TO_EMAIL` = `info@vayuvya.com`
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `587`
   - `SMTP_USER` = `info@vayuvya.com`
   - `SMTP_PASS` = *(16-character Google App Password)*
   - `SMTP_FROM` = `Vayuvya Defence <info@vayuvya.com>`

   *(If `SMTP_PASS` is not set, Enquiry and Contact forms automatically fall back to FormSubmit relay + `mailto:info@vayuvya.com`.)*

## Local Development
```bash
npm install
npm run dev
```
