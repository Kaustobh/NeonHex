# 08 — Reflection & Retrospective

## 💡 Lessons Learned

1. **Procedural Rendering is Extremely Powerful**: You do not always need complex 3D WebGL meshes to deliver an immersive, interactive customizer. Clever CSS variable manipulation can achieve 90% of the visual fidelity with 1% of the performance cost.
2. **State Modeling Early Prevents UI Bugs**: Building a single unified reactive state engine upfront (`cart`, `configurator`, `filter`) prevented out-of-sync state bugs between the cart drawer and customizer controls.

---

## 🔮 What I Would Improve With More Time

1. **Dynamic SVG Engraving Path Mapping**: Currently, custom monograms are rendered as styled HTML text overlays. Future iterations would render the monogram directly onto a curved SVG text path for enhanced 3D realism.
2. **Web Content Accessibility Guidelines (WCAG 2.1 AAA)**: Expand high-contrast focus rings and screen-reader specific aria-live notifications during fast cart additions.
3. **Saved Configuration Permalinks**: Encode custom configurations into URL query parameters (`?shell=stealth&glow=magenta&mono=KB01`) so users can share custom builds directly.
