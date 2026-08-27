# 01 — Component Inventory

| Component Name | Selector / Class | Description / Usage | React Prop / State Binding |
| :--- | :--- | :--- | :--- |
| **Primary Glow Button** | `.btn.btn-primary` | High-emphasis call to action with cyber glow border. | `type="button"`, `onClick` |
| **Secondary Border Button**| `.btn.btn-secondary` | Medium-emphasis secondary action button with translucent fill. | `type="button"`, `onClick` |
| **Ghost Text Button** | `.btn.btn-ghost` | Low-emphasis link/action button. | `type="button"`, `onClick` |
| **Filter Tag Chip** | `.chip.active-chip` | Removable filter indicator chip displaying `✕` trigger. | `onClick={() => removeFilter(tag)}` |
| **Option Selector Button** | `.option-button.active` | Toggle button for customizer finish and glow choices. | `className={active ? 'active' : ''}` |
| **Product Card** | `.card.product-card` | Catalog item card showcasing mini procedural cup render & price. | Product item object props |
| **Checkout Stepper** | `.checkout-step.active` | Wizard step indicator (1 through 5). | `activeStep` state integer |
| **Support Terminal Window** | `.cyber-bot-container` | Floating HUD chat window with system & user dialogue bubbles. | `botOpen` state boolean |
| **Procedural Tumbler Stage**| `.tumbler-wrap` | Interactive SVG/CSS vector vessel model. | `data-shell`, `data-glow` attributes |
