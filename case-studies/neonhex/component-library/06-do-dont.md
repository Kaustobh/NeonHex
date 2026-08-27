# 06 — UX Do's & Don'ts

| Category | ✅ DO | ❌ DON'T |
| :--- | :--- | :--- |
| **Pricing** | **DO** display the derived subtotal in BigInt Paise in real time during accessory selection. | **DON'T** hide custom engraving surcharges until final checkout. |
| **Inputs** | **DO** sanitize user monogram inputs to uppercase alphanumeric characters with a 12-char limit. | **DON'T** allow emojis, special characters, or multi-line strings in custom engravings. |
| **Theme Shift** | **DO** rely on HSL CSS custom variables on `:root` and `[data-theme="light"]` for theme transitions. | **DON'T** re-render the React component tree or load separate CSS files to toggle themes. |
| **Performance** | **DO** use procedural CSS `data-shell` and `data-glow` attribute rules for 3D tumbler visuals. | **DON'T** load multi-megabyte 3D WebGL GLTF files for basic color swatch previews. |
