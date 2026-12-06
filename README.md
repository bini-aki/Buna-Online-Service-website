# Buna Online Service Website
## ቡና ኦንላይን ሰርቪስ

A complete bilingual (Amharic / English) premium frontend website built with:
- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm run start
```

---

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Global styles + Google Fonts import
│   ├── layout.tsx         # Root layout with LanguageProvider
│   └── page.tsx           # Main page (assembles all sections)
├── components/
│   ├── Logo.tsx           # SVG logo with brand identity
│   ├── Navbar.tsx         # Responsive navbar + language switcher
│   ├── Footer.tsx         # Full footer with links and contacts
│   └── sections/
│       ├── HeroSection.tsx        # Hero with animated background
│       ├── ServicesSection.tsx    # 6 service cards with expand/collapse
│       ├── AboutSection.tsx       # About + mission/vision
│       ├── WhyChooseUsSection.tsx # 4 feature cards
│       ├── HowItWorksSection.tsx  # 3-step process
│       ├── ContactSection.tsx     # Telegram + phone contact cards
│       ├── InquirySection.tsx     # Form → Telegram integration
│       └── FAQSection.tsx         # Interactive accordion FAQ
├── context/
│   └── LanguageContext.tsx   # Global bilingual state (am/en)
├── data/
│   ├── services.ts           # 6 services static data
│   ├── faqs.ts               # 7 bilingual FAQ items
│   └── translations.ts       # Full am/en translations
└── types/
    └── index.ts              # TypeScript types
```

---

## Business Information

| Field | Value |
|-------|-------|
| Business Name | BUNA ONLINE SERVICE |
| Amharic Name | ቡና ኦንላይን ሰርቪስ |
| Telegram | [@Bunabot1](https://t.me/Bunabot1) |
| Phone 1 | 0993642634 |
| Phone 2 | 0933889672 |
| Phone 3 | +251931438712 |
| Country | Ethiopia |

---

## Features

- ✅ **Bilingual** — Full Amharic (default) and English support
- ✅ **Language switcher** — Persists across all sections
- ✅ **Responsive** — Mobile, tablet, and desktop
- ✅ **Animated** — Framer Motion scroll reveals, hover effects, transitions
- ✅ **Inquiry form** — Opens Telegram with prepared message (no server needed)
- ✅ **Copy phone** — One-click copy of phone numbers
- ✅ **FAQ accordion** — Interactive expandable Q&A
- ✅ **No backend** — Pure frontend, static data only
- ✅ **SEO ready** — Metadata configured in layout

---

## Brand Colors

| Name | Hex |
|------|-----|
| Navy Blue | `#101B35` |
| Royal Blue | `#2457D6` |
| Coffee Brown | `#6F432C` |
| Premium Gold | `#D6A84F` |
| White | `#FFFFFF` |
| Cream | `#F8F5EF` |
