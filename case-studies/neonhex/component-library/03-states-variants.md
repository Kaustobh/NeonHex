# 03 — Interactive Component States & Variants

## 🔘 Button Component States

| State | CSS Selector | Visual Behavior |
| :--- | :--- | :--- |
| **Default** | `.btn.btn-primary` | Background: `--cyan` gradient fill; Color: `#000`; Border: `--cyan`. |
| **Hover** | `.btn.btn-primary:hover` | Box-shadow glow pulse (`0 0 16px var(--cyan)`); transform scale `1.02`. |
| **Active / Pressed** | `.btn.btn-primary:active` | Transform scale `0.98`; reduced glow shadow. |
| **Focus Visible** | `.btn:focus-visible` | 2px solid `--cyan` outline with `4px` focus-offset ring. |
| **Disabled** | `.btn:disabled` | Opacity `0.4`; `pointer-events: none`; cursor `not-allowed`. |

---

## 🎨 Customizer Stage Swatch States

```css
/* Unselected Swatch */
.option-button {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-muted);
}

/* Selected Swatch */
.option-button.active {
  border-color: var(--cyan);
  color: var(--cyan);
  box-shadow: inset 0 0 8px rgba(57, 213, 255, 0.2);
}
```
