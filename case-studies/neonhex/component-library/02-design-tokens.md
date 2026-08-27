# 02 — Design Tokens (Colors, Typography, Spacing)

## 🎨 HSL Color Matrix

```css
/* Cyber Dark Matrix Default */
:root {
  --bg: hsl(240, 20%, 5%);
  --surface: hsl(240, 16%, 9%);
  --surface-card: hsl(240, 15%, 12%);
  --border: hsl(240, 14%, 18%);
  
  --magenta: hsl(320, 100%, 65%);
  --cyan: hsl(190, 100%, 60%);
  --violet: hsl(260, 100%, 68%);
  
  --text: hsl(0, 0%, 96%);
  --text-muted: hsl(240, 10%, 65%);
  --faint: hsl(240, 10%, 45%);
}

/* Light Shift Matrix */
[data-theme="light"] {
  --bg: hsl(220, 15%, 96%);
  --surface: hsl(0, 0%, 100%);
  --surface-card: hsl(220, 15%, 92%);
  --border: hsl(220, 12%, 84%);
  
  --text: hsl(240, 20%, 10%);
  --text-muted: hsl(240, 10%, 35%);
  --faint: hsl(240, 10%, 55%);
}
```

---

## 🔤 Typography Tokens

- **Display & Headlines**: `font-family: 'Oxanium', display, sans-serif;`
  - Scale: H1 (`2.75rem`), H2 (`2.0rem`), H3 (`1.25rem`)
- **Body & Subtitles**: `font-family: 'Inter', system-ui, sans-serif;`
  - Scale: Body (`1.0rem` / `16px`), Muted (`0.85rem`), Small Faint (`0.75rem` / `12px`)

---

## 📐 Spacing Scale
- `xs`: `0.25rem` (4px)
- `sm`: `0.5rem` (8px)
- `md`: `1.0rem` (16px)
- `lg`: `1.5rem` (24px)
- `xl`: `2.0rem` (32px)
- `2xl`: `3.0rem` (48px)
