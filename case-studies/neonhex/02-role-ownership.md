# 02 — Role & Ownership Matrix

## 👤 My Role
**UX Engineer & Lead Product Designer** (Solo end-to-end build).

---

## 📊 Detailed Ownership Breakdown

| Area / Phase | My Direct Ownership (100%) | Collaborative / External Input | Out of Scope / Excluded |
| :--- | :--- | :--- | :--- |
| **UX Information Architecture** | Single-page layout hierarchy, section ordering, cart drawer interactions. | None (Solo) | Multi-page routing reload flows. |
| **UI Design System** | Adaptive HSL color matrix, typography scale (`Oxanium`/`Inter`), component states. | Inspired by industrial cyberpunk aesthetics. | Third-party UI component libraries (Bootstrap/MUI). |
| **3D Customizer Engine** | Procedural CSS/SVG vector model, data-attribute binding (`data-shell`, `data-glow`). | None (Solo) | Heavy WebGL / Three.js 3D mesh rendering. |
| **Frontend Engineering** | React 18 unified state engine, BigInt Paise calculations, checkout step wizard. | Next.js 14 framework primitives. | Backend serverless production databases (JSON local fallback used). |
| **CI/CD & Deployment** | GitHub Actions workflow (`deploy.yml`), subpath routing (`/NeonHex`), `.nojekyll` setup. | GitHub Pages infrastructure. | Paid custom domain routing setup. |

---

## 💻 Code Ownership Highlights

1. **State Engine (`app/page.js`)**: Wrote 100% of the reactive state architecture coordinating `cart`, `configurator`, `filters`, `checkoutStep`, and `theme`.
2. **Styling System (`app/globals.css`)**: Hand-crafted 1,000+ lines of custom CSS custom properties, Keyframe glow pulses, and HSL matrix transitions.
3. **Ledger System (`app/page.js` & `api/configurator/save-build/route.js`)**: Implemented `BigInt` integer math for all pricing and surcharge computations.
