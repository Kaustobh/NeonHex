# Changelog

All notable changes to the **NEONHEX** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-08-19

### Added
- **Unified Reactive Core State**: Integrated React 18 cart state, configurator parameters, active catalog filters, and checkout pipeline into `app/page.js`.
- **Interactive 3D Configurator**: Built real-time derived total calculations in BigInt Paise (`₹1 = 100 Paise`) with dynamic container visual updates (`data-shell`, `data-glow`).
- **Alphanumeric Monogram Sanitization**: Added strict 12-character limit and spacing removal for laser custom engravings.
- **Computed Catalog Filtering Pipeline**: Multi-criteria filter engine by color, volume, lid mechanism, and use-case with active filter tag chips.
- **Adaptive Dual-Matrix Theme System**: Universal HSL variable matrix transitioning seamlessly between Cyber Dark (`[data-theme="dark"]`) and Light (`[data-theme="light"]`).
- **Linear 5-Step Checkout**: Courier webhook simulation, ZIP code verification, and stock reservation handling.
- **HEX-AI Core Support Bot**: Floating HUD terminal dialogue component querying AI support protocol.
- **Standardized Footer Copyright**: Applied `Copyright © 2026 Kaustobh Bhattacharya` to footer across client layouts.
- **GitHub Pages CI/CD Workflow**: Configured `.github/workflows/deploy.yml` with Next.js static export (`output: 'export'`) and dynamic repository `basePath` resolution.
- **Documentation Suite**: Added `README.md`, `DEPLOYMENT.md`, `CONTRIBUTING.md`, and `CHANGELOG.md`.
