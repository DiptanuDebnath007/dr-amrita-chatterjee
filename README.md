# Dr. Amrita Chatterjee — The Gynae Giggles

Editorial portfolio and patient-education web application for **Dr. Amrita Chatterjee** (`MBBS, MS, DNB, FMAS`), Indian Obstetrician & Gynaecologist and founder of **The Gynae Giggles** (*"Helping Women Understand – Is This Normal?"*).

## Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **3D & Motion:** Three.js, React Three Fiber, GSAP (`ScrollTrigger`), Lenis, Framer Motion, Lucide Icons
- **Live Instagram Recent Reels:** Server-side official public embed feed (`/api/instagram-feed`) and CDN thumbnail proxy (`/api/instagram-thumb`) configured for both Vite dev/preview middleware and serverless deployment (`api/`).

## Local Development
```bash
npm install
npm run dev
```

## Typecheck & Production Build
```bash
npm run typecheck
npm run build
```

## Official Assets
- Hero Portrait: `public/images/dr-amrita-chatterjee.png`
- Studio Portrait: `public/images/dr-amrita-chatterjee-studio.jpg`
- Local Fallback Reel Thumbnails: `public/images/reels/`
