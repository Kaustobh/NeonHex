# 04 — Accessibility & Inclusive Design Notes

## ♿ WCAG 2.1 Compliance & Features

1. **Semantic Structure**:
   - Uses `<header role="banner">`, `<main id="main">`, `<aside>`, `<section>`, and `<footer role="contentinfo">`.
2. **Keyboard Focus Navigability**:
   - Interactive elements have explicit `:focus-visible` ring indicators.
   - High contrast focus rings (`outline: 2px solid var(--cyan)`) ensure visibility in both Cyber Dark and Light modes.
3. **Color Contrast Ratios**:
   - Text elements maintain a minimum contrast ratio of **4.5:1** against surface backgrounds.
   - Primary headers and callout highlights maintain **7:1 AAA contrast ratio**.
4. **Screen Reader ARIA Attributes**:
   - Floating support HUD window includes `role="dialog"` and `aria-label="Support Terminal"`.
   - Customizer preview container includes `role="img"` and dynamic `aria-label` describing active selections.
   - Category filter panels include `aria-label="Product Search Filters"`.
