# NEONHEX // Core Hydration Architecture

[![Build & Deploy](https://github.com/Kaustobh/NeonHex/actions/workflows/deploy.yml/badge.svg)](https://github.com/Kaustobh/NeonHex/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-00f0ff?style=flat&logo=github)](https://kaustobh.github.io/NeonHex/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org/)

> **NEONHEX** is an ultra-polished, futuristic cyberpunk e-commerce web application featuring real-time 3D product customization, computed filter pipelines, a reactive checkout engine, dual-matrix themes (Cyber Dark / Light), and an integrated AI support protocol (**HEX-AI Core**).

🌐 **Live Deployment**: [https://kaustobh.github.io/NeonHex/](https://kaustobh.github.io/NeonHex/)

---

## ⚡ Core Features

- **Unified Reactive State Engine**: Synchronized cart, real-time configurator state, catalog filter chips, and linear 5-step checkout.
- **Interactive 3D Customizer**: Dynamic container visual updates (`data-shell`, `data-glow` binding), instant BigInt Paise price derived computations, custom accessories, and alphanumeric-only laser monogram engraving (12-character limit).
- **Dual-Matrix Adaptive Theme**: High-contrast Cyber Dark (`[data-theme="dark"]`) and clean Light (`[data-theme="light"]`) matrices with universal HSL smooth bezier transitions.
- **Computed Catalog Filter Pipeline**: Dynamic multi-criteria filtering by color, volume, lid mechanism, and use-case with active filter tags and one-click dismissals.
- **Linear 5-Step Checkout Stack**: Interactive delivery courier webhook simulation, real-time pin code verification, and secure stock reservation handling.
- **HEX-AI Core Support Terminal**: Floating HUD assistant querying the telemetry support protocol for instant user assistance.
- **Zero-Dependency Portable Client**: Includes a standalone single-file offline fallback (`NEONHEX_STANDALONE.html`).

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router, Static HTML Export)
- **UI & Styling**: React 18, Custom CSS3 Custom Properties (HSL Cyber Palette), CSS Keyframe Animations
- **Typography**: `Oxanium` & `Inter` Google Fonts
- **Deployment & CI/CD**: GitHub Actions, GitHub Pages (`output: 'export'`)
- **Ledger Integrity**: Integer BigInt Paise calculations (`₹1 = 100 Paise`) to eliminate floating-point precision issues.

---

## 📁 Project Directory Structure

```
NeonHex/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated CI/CD GitHub Pages deployment
├── app/
│   ├── api/                    # Serverless API endpoints & AI chatbot route
│   │   ├── chat/
│   │   ├── checkout/
│   │   └── configurator/
│   ├── globals.css             # Adaptive themes, keyframe glows & HUD styles
│   ├── layout.js               # Root HTML metadata & font loader
│   └── page.js                 # Primary unified application & state engine
├── data/
│   ├── db.json                 # Local database storage fallback
│   └── neonhex_schema.sql      # Database schema specification
├── public/
│   ├── .nojekyll               # Prevents GitHub Pages Jekyll build filter
│   ├── favicon.ico
│   └── 404.html                # GitHub Pages client-side fallback route
├── NEONHEX_STANDALONE.html     # Portable single-file offline build
├── next.config.js              # Next.js static export & basePath config
├── package.json
├── README.md
├── DEPLOYMENT.md
├── CONTRIBUTING.md
└── CHANGELOG.md
```

---

## 🚀 Quickstart & Local Development

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation & Run

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Kaustobh/NeonHex.git
   cd NeonHex
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production Build & Export Test**:
   ```bash
   npm run build
   ```
   The static export output will be generated inside the `out/` directory.

---

## 🚢 Deployment Summary

This project is configured for **automated deployment to GitHub Pages** using **GitHub Actions**.

1. Every push to the `main` branch triggers `.github/workflows/deploy.yml`.
2. Next.js exports the static site (`output: 'export'`) with the repository base path (`/NeonHex`).
3. The generated site is published live at **[https://kaustobh.github.io/NeonHex/](https://kaustobh.github.io/NeonHex/)**.

For complete details on CI/CD configuration and troubleshooting, refer to [`DEPLOYMENT.md`](./DEPLOYMENT.md).

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

Developed by **Kaustobh Bhattacharya** — Copyright © 2026.
