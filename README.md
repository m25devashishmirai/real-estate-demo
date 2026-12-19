# Aurelia Estates — International Luxury Real Estate Platform (Demo)

A redesigned, cinematic luxury real estate demonstration built for showcasing modern digital experiences to international buyers, sellers, brokers, and developers.

## Tech Stack
- **React 19 + TypeScript + Vite 6** — Fast development, strict typing, optimized code-split bundles
- **Tailwind CSS v4 + CSS Design Tokens** — Obsidian navy (`#0B111B`), warm alabaster (`#F7F5F0`), champagne gold (`#C8A96A`)
- **Three.js** — Procedural twilight 3D architectural glass villa in the hero with mouse/scroll parallax and graceful fallback
- **Framer Motion** — Scroll reveals, page transitions, magnetic buttons, card tilt, animated counters, and `prefers-reduced-motion` support
- **React Router (HashRouter)** — Seamless multi-page routing (`Home`, `Listings`, `Property Detail`, `For Sellers`, `Brokers & Agents`, `About`, `Contact`, `404`)
- **Lucide React** — Crisp UI iconography

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Preserved & Upgraded Features
- All 6 original Dubai listings migrated with original IDs, prices, and imagery (`public/assets/`)
- Expanded to **12 international listings** across **Dubai, London, New York, Singapore, and Mumbai**
- Multi-currency switcher (`USD`, `EUR`, `GBP`, `AED`, `INR`) & language selector (`EN`, `FR`, `AR`)
- Saved shortlist (`localStorage: aurelia-saved`) & local Demo Enquiry Inbox (`localStorage: aurelia-enquiries`)
- Upgraded natural-language **Smart Concierge** matcher across all cities and features
- Side-by-side **Property Comparison Matrix** (up to 3 residences)
- Live **Mortgage / EMI Calculator** on every property detail page
- Grid / List / **Interactive Map** toggle on Listings

## How to Swap Media, Content & 3D Models
- **Images:** Replace the JPEG/WebP files inside `public/assets/` (`hero.jpg`, `villa.jpg`, `marina.jpg`, `penthouse.jpg`, `townhouse.jpg`, `tower.jpg`, `interior.jpg`) or update URLs in `src/data/properties.ts`.
- **Listings & Cities:** Edit `PROPERTIES` and `CITIES` in `src/data/properties.ts`.
- **Agents, Offices, Testimonials & Insights:** Edit `src/data/content.ts`.
- **Hero 3D Model:** Customize the procedural villa in `src/components/Hero3D.tsx`, or swap it for a compressed `.glb`/`.gltf` model loaded via Three.js `GLTFLoader`.
- **Property 360° Tours:** Replace the placeholder modal inside `src/pages/PropertyDetailPage.tsx` with a Matterport or Spline `<iframe>`.

## Demo Notice
Listings, pricing, advisor profiles, and office contacts are fictional placeholders for demonstration. All form submissions stay inside your browser's `localStorage` and never leave your device.
