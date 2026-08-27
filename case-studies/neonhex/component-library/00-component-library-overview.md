# Design System & Component Architecture Overview

## 🎯 Architecture Philosophy

The NEONHEX design system is built around a **lightweight, adaptive HSL token matrix** paired with **pure CSS custom property bindings**. It requires zero runtime CSS-in-JS compilation overhead and relies on standard CSS keyframe animations for high-frequency glow and hover effects.

---

## 🎨 Primary System Principles

1. **Adaptive HSL Dual-Matrix**: All color tokens are defined using HSL variables on `:root` and overridden via `[data-theme="light"]`. Switching themes mutates variable values without touching component tree state.
2. **Procedural Rendering Tokens**: Tumbler visual attributes (`data-shell="stealth"`, `data-glow="magenta"`) drive CSS selectors directly to render glows and finishes without downloading static image sprites.
3. **Responsive Grid & Spacing**: Built on a 4px baseline token scale (`0.25rem` to `3rem`).
