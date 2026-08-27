# Case Study 01 // Fintech Wealth Management Dashboard Redesign

[![Status](https://img.shields.io/badge/Status-Completed-success?style=flat-square)]()
[![Role](https://img.shields.io/badge/Role-Lead%20UX%2FUI%20Designer%20%26%20Frontend%20Engineer-00f0ff?style=flat-square)]()
[![Domain](https://img.shields.io/badge/Domain-Fintech%20%2F%20WealthTech-black?style=flat-square)]()

A complete overhaul of the legacy wealth management architecture focusing on cognitive load reduction, progressive data virtualization, and streamlined user decision flows.

---

## 📊 Primary KPI Impact

| Metric | Before | After | Change |
| :--- | :--- | :--- | :--- |
| **Task Completion Time** | 120s | 45s | **-40% Drag** |
| **Net Promoter Score (NPS)** | 42 | 68 | **+32% Elev** |
| **30-Day User Retention** | 58% | 83% | **+25% Lift** |
| **Cognitive Friction Score** | High (Multi-tier modal nesting) | Low (Contextual HUD) | **Streamlined** |

---

## 🎯 The Problem & UX Hypothesis

### Problem Space
Legacy wealth management platforms present multi-tier investment vehicles with severe visual clutter. Users frequently suffer from decision paralysis when attempting to extract standard portfolio balances, performance trends, and transaction statuses.

### Core UX Hypothesis
> *By decoupling complex financial instruments into progressive structural cards, interactive spline curves with dynamic timeframe filtering, and clear visual hierarchy, we can reduce cognitive fatigue and accelerate portfolio health assessments.*

---

## 🛠️ Design & Engineering Process

### 01. Research & Heuristic Audit
- Conducted user interviews with 15 active wealth advisors and retail investors.
- Identified primary friction point: users spend **70% of their session** navigating nested tables just to confirm total net valuation and daily yield.

### 02. Draggable A/B Wireframing
- Prototyped low-fidelity schematic layouts against high-fidelity interactive glassmorphic interfaces.
- Implemented draggable split-screen wireframe sliders to test spatial density, whitespace distribution, and glanceability.

### 03. High-Fidelity Interactive Dashboard
- Engineered an interactive SVG balance spline graph with real-time gradient fill area.
- Integrated dynamic timeframe filters (**1D**, **1W**, **1M**, **1Y**, **ALL**) with instant client-side data re-computation.
- Implemented 3D parallax tilt feedback and micro-interaction states on portfolio nodes.

---

## 💻 Technical Implementation Details

- **Tech Stack**: Next.js 14, React 18, Tailwind CSS, SVG Bezier Interpolation, CSS Keyframes.
- **State Management**: Zero-latency reactive state hooks for timeframe toggles and asset allocation weighting.
- **Accessibility**: High-contrast dark void palette (`#050507`) with neon cyan (`#00F3FF`) and acid lime (`#D4FF00`) indicators meeting WCAG 2.1 AA standards.

---

## 🔗 Related Links & Assets
- 🌟 **Interactive Live Portfolio**: [View in Portfolio Showcase](../../index.html#work)
- 🎯 **Recruiter 60-Second Snapshot**: [Recruiter Index](../recruiter-index.md)
- 📘 **Case Studies Hub**: [All Case Studies](../README.md)
