# NEONHEX // Contributing Guidelines

Thank you for contributing to **NEONHEX**! To maintain code quality, styling consistency, and smooth CI/CD automation, please adhere to the following workflow guidelines.

---

## 🌲 Git Branching Conventions

Always create a descriptive branch off of `main` before starting work:

- **Features**: `feature/short-description` (e.g., `feature/3d-model-lighting`)
- **Bug Fixes**: `fix/short-description` (e.g., `fix/monogram-sanitization`)
- **Documentation**: `docs/short-description` (e.g., `docs/deployment-update`)
- **Refactoring / Maintenance**: `chore/short-description` (e.g., `chore/dependency-upgrade`)

---

## 📝 Conventional Commit Standards

We enforce [Conventional Commits](https://www.conventionalcommits.org/) format for clear git histories and automated changelogs:

### Format:
`<type>(<scope>): <short summary>`

### Allowed Types:
- `feat`: A new feature for the user or UI.
- `fix`: A bug fix or patch.
- `docs`: Changes to documentation files (`README.md`, `DEPLOYMENT.md`, etc.).
- `style`: Formatting changes, CSS styling tweak, missing semi-colons (no code logic change).
- `refactor`: Code change that neither fixes a bug nor adds a feature.
- `perf`: Code performance optimization.
- `test`: Adding or updating tests.
- `chore`: Maintenance tasks, package updates, build configuration.

### Examples:
- `feat(configurator): add laser surcharge calculation for custom monograms`
- `fix(theme): prevent background flash during cyber-dark transition`
- `docs(readme): add GitHub Pages live url badge`
- `chore(deps): update Next.js to 14.2.35`

---

## 🧪 Pre-Commit Checklist

Before submitting a Pull Request (PR), ensure your local environment passes all validation checks:

1. **Format & Syntax**: Ensure code adheres to React 18 patterns and CSS variable HSL standards.
2. **Build Check**: Run `npm run build` locally to verify there are zero compilation or static export errors.
3. **Paise Ledger Integrity**: Ensure all price calculations use integer BigInt Paise (`₹1 = 100 Paise`).
4. **Alphanumeric Inputs**: Verify text inputs (such as monograms) sanitize user input to 12 alphanumeric characters.

---

## 🔀 Pull Request (PR) Submission Process

1. Push your branch to GitHub:
   ```bash
   git push origin feature/your-feature-name
   ```
2. Open a Pull Request against the `main` branch.
3. Fill out the PR template describing:
   - What changes were made.
   - Screenshots/video clips for UI changes.
   - Verification steps taken.
4. Wait for CI workflow checks (`Build & Deploy`) to pass.
5. Merge upon approval!
