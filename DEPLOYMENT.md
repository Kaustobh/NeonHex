# NEONHEX // Deployment & Hosting Guide

This guide outlines the CI/CD deployment architecture, sub-path routing configurations, asset handling rules, and troubleshooting procedures for hosting **NEONHEX** on GitHub Pages.

---

## 🎯 Hosting Architecture

NEONHEX uses Next.js 14 static site export (`output: 'export'`) configured specifically for sub-path deployment on GitHub Pages under `https://<username>.github.io/<repo-name>/`.

---

## 🚀 GitHub Actions Deployment (Recommended)

Automated build and deployment is configured via `.github/workflows/deploy.yml`.

### Workflow Workflow Steps:
1. **Trigger**: Occurs automatically on every `git push` to `main`.
2. **Setup**: Installs Node.js 18 and restores `npm` dependency cache.
3. **Build**: Executes `npm run build`, which triggers Next.js static export with `GITHUB_ACTIONS=true` to automatically apply the repository sub-path (`/NeonHex`).
4. **Artifact Upload**: Uploads the `./out` directory as a GitHub Pages artifact.
5. **Publish**: Deploys the artifact to GitHub Pages via `actions/deploy-pages@v4`.

---

## ⚙️ Repository Settings Configuration

To enable GitHub Actions deployment:

1. Open your repository on GitHub: `https://github.com/Kaustobh/NeonHex`
2. Navigate to **Settings** > **Pages** (under Code and automation).
3. Under **Build and deployment**:
   - **Source**: Select **GitHub Actions**.
4. Save settings. Future pushes to `main` will automatically build and publish the site.

---

## 🛠️ Sub-Path Routing & Asset Integrity Rules

1. **Next.js Base Path Configuration**:
   In `next.config.js`, the `basePath` and `assetPrefix` are dynamically injected when building in GitHub Actions:
   ```javascript
   const isGithubActions = process.env.GITHUB_ACTIONS || false;
   const repo = isGithubActions ? '/NeonHex' : '';

   module.exports = {
     output: 'export',
     basePath: repo,
     assetPrefix: repo ? `${repo}/` : undefined,
     images: { unoptimized: true }
   };
   ```

2. **`.nojekyll` File Requirement**:
   GitHub Pages runs Jekyll by default, which ignores folders starting with an underscore (such as Next.js `_next/` static chunk directories). A `.nojekyll` file is created automatically inside `./public/.nojekyll` and copied into `./out/.nojekyll` during build.

3. **Fallback Route (`404.html`)**:
   `public/404.html` ensures that deep routing requests or broken URLs gracefully redirect back to the home interface without throwing GitHub 404 errors.

---

## 🔍 Troubleshooting Matrix

| Issue | Root Cause | Solution |
| :--- | :--- | :--- |
| **Blank Screen / 404 Assets** | Missing `basePath` or missing leading slash in sub-path. | Verify `next.config.js` includes `basePath: '/NeonHex'` when building for GitHub Pages. |
| **CSS/JS 404 (`_next/...` missing)** | GitHub Pages Jekyll parser filtering out `_next` folders. | Ensure `.nojekyll` exists in the root of the output build directory (`out/.nojekyll`). |
| **Images Not Loading** | Unoptimized Next.js Image loader expecting Node server. | Ensure `images: { unoptimized: true }` is set in `next.config.js`. |
| **API Endpoints Returning 404** | GitHub Pages is a purely static host without Node serverless routes. | Code fallbacks are built into `app/page.js` to execute local state simulations when static responses are received. |
| **Workflow Permission Error** | GitHub Actions missing write permissions for Pages. | Go to **Settings > Actions > General > Workflow permissions** and select **Read and write permissions**. |

---

## 📝 Manual Deployment via `gh-pages` CLI (Alternative)

If you prefer to deploy manually from your terminal without GitHub Actions:

```bash
# 1. Install gh-pages helper
npm install --save-dev gh-pages

# 2. Build production static bundle
GITHUB_PAGES=true npm run build

# 3. Create .nojekyll in out directory
touch out/.nojekyll

# 4. Deploy out/ directory to gh-pages branch
npx gh-pages -d out -b gh-pages
```

Once pushed, go to **Settings > Pages** and set **Source** to `Deploy from a branch` -> `gh-pages` branch `/ (root)`.
