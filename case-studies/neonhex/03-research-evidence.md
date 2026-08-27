# 03 — Research & Evidence

## 🔎 Discovery Methodology

To design a high-converting, low-friction custom product experience, a competitive teardown and heuristic evaluation of existing e-commerce customizers was conducted.

---

## 📊 Key Research Findings

| Category | Typical Competitor Pattern | Identified Friction | NEONHEX UX Counter-Measure |
| :--- | :--- | :--- | :--- |
| **3D Rendering** | WebGL / Canvas canvas elements loading multi-megabyte 3D `.gltf` assets. | Blank white screens, 5s+ loading spinners, thermal throttling on mobile devices. | Pure procedural SVG vector shapes with CSS `data-shell` & `data-glow` attribute binding. Instant render. |
| **Pricing Transparency** | Base price shown; add-ons (engraving, caps, straps) calculate only after clicking "Add to Cart". | Unexpected total spikes causing high cart abandonment. | Derived real-time total updates in BigInt Paise directly visible in the customizer control panel. |
| **Monogram Input** | Unrestricted text fields allowing emojis, special characters, and long strings. | Engraving overlaps preview model boundaries or fails in manufacturing. | Alphanumeric-only regex sanitization (`/[^a-zA-Z0-9]/g`) with strict 12-character uppercase capping. |
| **Theme Adaptability** | Fixed dark background or harsh static light mode. | Eye fatigue during night browsing or poor readability in bright outdoor sunlight. | Dual-matrix HSL variable system allowing seamless 1-click theme switching. |

---

## 🛠️ Artifact Baseline

- **Baseline App**: Standalone offline client (`NEONHEX_STANDALONE.html`).
- **Codebase Audits**: Inspected bundle sizes, state mutation patterns, and accessibility contrast compliance.
