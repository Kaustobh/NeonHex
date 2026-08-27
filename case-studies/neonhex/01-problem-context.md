# 01 — Problem Statement & Context

## 🔴 The Problem

Custom product e-commerce applications (such as custom apparel, tech accessories, and drinkware) suffer from three recurring user experience bottlenecks:

1. **High Initial Load Overhead**: Relying on heavy 3D rendering engines (WebGL / Three.js) often injects 5MB+ asset bundles, leading to long initial loading spinners (>5 seconds) on mobile network connections.
2. **Opaque & Laggy Pricing Feedback**: Accessories, custom engravings, and finish upgrades often update pricing asynchronously or delay calculation until the final step, creating buyer friction and unexpected cart totals.
3. **Complex, Disconnected Customizer Flows**: Users get lost in multi-screen configurators without a visual anchor showing real-time updates to their specific configuration.

---

## 🎯 Target Audience & Users

- **Niche Hardware Collectors & Tech Enthusiasts**: Value industrial styling, tactile feedback, and high visual polish.
- **On-the-Go Commuters & Shift Workers**: Require rapid mobile navigation, clear capacity specifications (600ml / 750ml / 900ml), and clear thermal performance retention figures (18h cold / 10h hot).

---

## ⚙️ Baseline Constraints

- **Zero External 3D Library Dependencies**: The application must run smoothly on low-power mobile devices without requiring GPU-intensive WebGL or canvas contexts.
- **Financial Ledger Integrity**: All monetary values must be represented strictly as BigInt Paise integers (`1 INR = 100 Paise`) to avoid floating-point math errors (`34.99 * 100 = 3498.9999999999995`).
- **Responsive Theme Adaptability**: Must support both high-contrast Cyber Dark (`[data-theme="dark"]`) and clean Light (`[data-theme="light"]`) matrices without page reload or visual layout shifts.

---

## 💥 Risk of Inaction

If these friction points were left unaddressed:
- Mobile users on 3G/4G connections would abandon the site during heavy WebGL initial bundle downloads.
- Opaque pricing additions (such as custom engraving surcharges) would lead to cart abandonment at final checkout authorization.
