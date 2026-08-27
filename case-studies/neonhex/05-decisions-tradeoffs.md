# 05 — Key Decisions & Trade-Offs

## ⚖️ Architectural & Design Decision Matrix

### Decision 1: Procedural CSS/SVG Vector Rendering vs. WebGL / Three.js 3D Engine
* **Chosen Option**: Procedural CSS/SVG Vector Model driven by `data-shell` and `data-glow` attributes.
* **Alternative Considered**: Three.js WebGL canvas rendering GLTF 3D mesh files.
* **Why Chosen**: Reduced bundle size from >5MB to <100KB. Eliminated mobile GPU heat and battery drain. Provided instant 60fps color swatch transitions.
* **Trade-Off Accepted**: Cannot rotate the product in full 360-degree freeform space; visual view is fixed to high-detail front and schematic views.

---

### Decision 2: BigInt Paise Ledger Engine vs. Floating-Point Standard Math
* **Chosen Option**: Integer BigInt Paise state engine (`₹1 = 100 Paise`) for all calculations.
* **Alternative Considered**: Standard JavaScript `Number` floating-point math (`price * quantity`).
* **Why Chosen**: Standard floating-point math causes rounding bugs (e.g., `34.99 + 1.99 = 36.980000000000004`). In limited drop e-commerce, rounding discrepancies break ledger reconciliation.
* **Trade-Off Accepted**: Requires converting integers to formatted decimal strings (`(paise / 100).toFixed(2)`) across all UI render nodes.

---

### Decision 3: Adaptive HSL Custom Property Theme System vs. CSS-in-JS / Static Themes
* **Chosen Option**: Universal CSS custom properties defined with HSL values on `:root` and `[data-theme="light"]`.
* **Alternative Considered**: Tailwind dark class toggles or Styled-Components theme providers.
* **Why Chosen**: Allows instant theme switching without re-rendering React component trees or loading secondary CSS stylesheets. HSL values enable smooth CSS keyframe glow intensity adjustments.
* **Trade-Off Accepted**: Requires careful manual management of CSS variable tokens to avoid fallback color mismatches.
