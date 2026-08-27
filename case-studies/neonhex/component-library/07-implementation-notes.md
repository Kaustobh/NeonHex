# 07 — Frontend Implementation Notes

## ⚙️ React 18 & Next.js Implementation Details

```javascript
// Example: Derived Price Calculation in BigInt Paise
const BASE_PRICE_PAISE = 349900n;
const ENGRAVING_SURCHARGE_PAISE = 19900n;
const STRAP_SURCHARGE_PAISE = 29900n;
const STRAW_SURCHARGE_PAISE = 24900n;
const COASTER_SURCHARGE_PAISE = 39900n;

const configTotalPaise = useMemo(() => {
  let total = BASE_PRICE_PAISE;
  if (configMonogram.trim().length > 0) total += ENGRAVING_SURCHARGE_PAISE;
  if (configStrap) total += STRAP_SURCHARGE_PAISE;
  if (configStrawLid) total += STRAW_SURCHARGE_PAISE;
  if (configCoaster) total += COASTER_SURCHARGE_PAISE;
  return total;
}, [configMonogram, configStrap, configStrawLid, configCoaster]);
```

## 🎨 CSS Attribute Selectors for Procedural 3D Stage

```css
.preview-stage[data-shell="stealth"] .tumbler .cup-body {
  background: linear-gradient(180deg, #101217 0%, #1c202a 100%);
}

.preview-stage[data-glow="magenta"] .tumbler .hex {
  background: var(--magenta);
  box-shadow: 0 0 12px var(--magenta);
}
```
