# Executive Case Study Snapshot (60-Second Scan)

**Candidate**: UX Engineer / Product UX Designer  
**Project**: NEONHEX — Cyberpunk Performance Tumbler Commerce & 3D Customizer  
**Role**: End-to-End UX Designer & Frontend UX Engineer (Solo Build)  
**Tech Stack**: React 18, Next.js 14, Custom HSL CSS3 Variables, BigInt Paise Calculation Engine, GitHub Pages CI/CD  
**Live Site**: [https://kaustobh.github.io/NeonHex/](https://kaustobh.github.io/NeonHex/)  
**Code Repository**: [https://github.com/Kaustobh/NeonHex.git](https://github.com/Kaustobh/NeonHex.git)

---

## ⚡ 1. The Core Problem
Most e-commerce customizers rely on heavy WebGL/Three.js 3D engines that cause high initial load times (>5s), frame stutters on mobile devices, and hidden add-on costs that surface only at final checkout—leading to high drop-off rates during customization.

## 💡 2. The UX & Engineering Solution
Built a lightweight, zero-dependency procedural customizer using pure CSS3 custom variables and SVG vector layers combined with an instant BigInt Paise pricing calculation engine (`₹1 = 100 Paise`) and an adaptive dual-matrix HSL theme system (Cyber Dark & Light).

```
[Procedural CSS/SVG Model]  --->  [Zero WebGL Overhead]  --->  [<100KB First Load JS]
[BigInt Paise Ledger Engine] --->  [Instant Price Sync]   --->  [Zero Floating-Point Error]
[Adaptive HSL Theme System] --->  [Cyber Dark & Light]    --->  [Universal Bezier Transitions]
```

## 🛠️ 3. Key Ownership & Technical Scope
- **UX & UI Design**: Built component library, design tokens, color palette, customizer flows, and 5-step checkout stack.
- **Frontend Architecture**: Implemented unified React 18 reactive state engine handling cart, filter pipeline, customizer, and HUD chat overlay.
- **Ledger Integrity**: Programmed integer BigInt Paise ledger to eliminate floating-point rounding bugs during limited drops.
- **Accessibility & Optimization**: Enforced ARIA attributes, semantic HTML5 tags, high-contrast matrix modes, and sub-100KB First Load JS bundle size.

## 📊 4. Verified Outcomes & Highlights
- **Performance**: 99.7KB First Load JS size for index page; static export served in under 1 second.
- **Usability**: Eliminates 3D canvas loading spinners, providing instant feedback on color swatches, monograms, and accessory add-ons.
- **Compatibility**: Runs seamlessly across desktop and mobile devices without requiring GPU WebGL acceleration.

---
*For a deeper dive into design decisions, alternative evaluations, and design system tokens, view the full [NEONHEX Documentation Directory](./neonhex/00-overview.md).*
