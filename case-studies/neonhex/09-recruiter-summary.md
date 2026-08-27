# NEONHEX — Printable Recruiter One-Pager

**Candidate**: UX Engineer / Product UX Designer  
**Project Scope**: Full-Stack UX Engineering & Product Design (Solo Build)  
**Tech Stack**: React 18, Next.js 14, HSL CSS Custom Properties, GitHub Pages CI/CD  
**Live Application**: [https://kaustobh.github.io/NeonHex/](https://kaustobh.github.io/NeonHex/)

---

## 🎯 Executive Overview
NEONHEX is a high-polish cyberpunk e-commerce web application featuring a real-time product customizer, an adaptive HSL dual-matrix theme system, and a 5-step checkout stack.

---

## 💡 The Core Problem Solved
Traditional product customizers rely on heavy WebGL 3D engines (>5MB) that load slowly on mobile devices and delay price feedback. NEONHEX replaces WebGL with a **procedural CSS/SVG vector customizer** and an **instant BigInt Paise pricing ledger**, delivering instant sub-100ms visual and financial feedback.

---

## 🛠️ Key Ownership & Architectural Accomplishments

1. **Design System & HSL Theme Matrix**: Designed an adaptive HSL color system supporting instant switching between Cyber Dark (`[data-theme="dark"]`) and Light mode (`[data-theme="light"]`).
2. **Procedural Vector Engine**: Rendered interactive tumbler models using custom properties (`data-shell`, `data-glow`) eliminating WebGL engine load times.
3. **Financial Ledger Accuracy**: Programmed integer BigInt Paise calculation logic (`₹1 = 100 Paise`) preventing floating-point currency rounding errors.
4. **Optimized CI/CD Deployment**: Configured Next.js static export (`output: 'export'`) with GitHub Actions workflow serving production builds in under 1 second.

---

## 📊 Key Verified Metrics
- **First Load JS**: **99.7 kB** (sub-100KB production bundle).
- **Static Pages Exported**: **14 / 14 routes**.
- **Performance**: Zero external 3D WebGL library dependencies.
