const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, '..', 'public', 'cyberpunk-tumbler-commerce2.html');
const backupPath = path.join(__dirname, '..', 'public', 'cyberpunk-tumbler-commerce2.html.bak');

console.log('=========================================================================');
console.log('🛠️ STARTING PROGRAMMATIC STOREFRONT HTML RECONCILIATION');
console.log('=========================================================================');

if (!fs.existsSync(targetPath)) {
  console.error('[Error] Target e-commerce HTML file not found at:', targetPath);
  process.exit(1);
}

// 1. Create safety backup
fs.copyFileSync(targetPath, backupPath);
console.log('[Step 1] Created safety backup file at:', backupPath);

// 2. Read file content
let html = fs.readFileSync(targetPath, 'utf8');

// Normalize line endings to LF (\n)
html = html.replace(/\r\n/g, '\n');

// 3. Inject Link to external ecommerce-styles.css before </head>
console.log('[Step 2] Injecting external stylesheet link...');
const closingHead = '</head>';
const cssLink = '  <link rel="stylesheet" href="/ecommerce-styles.css">\n</head>';
html = html.replace(closingHead, cssLink);

// 4. Inject fixed .gravity-core-viewport right after <body> starts
console.log('[Step 3] Injecting detached video core layer...');
const bodyStart = '<body>';
const videoCore = `<body>
  <!-- Detached Atmospheric Video Core (Anti-Gravity Engine) -->
  <div class="gravity-core-viewport">
    <video id="cyber-bg-video" playsinline muted preload="auto" disablepictureinpicture controlslist="nodownload nofullscreen noremoteplayback">
      <source src="assets/videos/cyberpunk-bg-720p.mp4" type="video/mp4">
    </video>
    <div class="video-hud-vignette"></div>
  </div>`;
html = html.replace(bodyStart, videoCore);

// 5. Restore the clean semantic layout of `#home` by removing the old wrappers
console.log('[Step 4] Restoring clean semantic hero #home section...');
// Remove the old wrapping elements
html = html.replace('<div class="video-scroll-engine">', '');
html = html.replace('<div class="video-sticky-core">', '');
html = html.replace('</div>\n      <section class="hero" id="home">', '<section class="hero" id="home">');

// Find and clean the closing tag of the old video-scroll-engine wrapper
// The old merge script did: lines[i] = `    </section>\n    </div>`;
// So let's replace `    </section>\n    </div>` with `    </section>` in the file.
html = html.replace('</section>\n    </div>', '</section>');

// 6. Clean up old inline JavaScript and link the new ecommerce-core.js
console.log('[Step 5] Cleaning old GSAP code and linking ecommerce-core.js...');
// Find where the old JS inject starts: `<!-- GSAP & ScrollTrigger CDN Libraries -->`
const scriptStartIdx = html.indexOf('<!-- GSAP & ScrollTrigger CDN Libraries -->');
if (scriptStartIdx === -1) {
  console.error('[Error] Could not locate the injected script tags.');
  process.exit(1);
}

// Keep the Base64 variable declaration line but wipe out the old GSAP timeline JS
const lines = html.split('\n');
let base64LineIndex = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].trim().startsWith('const base64Video = "data:video')) {
    base64LineIndex = i;
    break;
  }
}

if (base64LineIndex === -1) {
  console.error('[Error] Could not find the Base64 video line inside HTML.');
  process.exit(1);
}

const base64Line = lines[base64LineIndex];

// Rebuild the footer of the document
// Keep everything before the injected scripts
const htmlHeaderAndBody = html.substring(0, scriptStartIdx);

// Assemble the clean, high-performance externalized scripts
const cleanScripts = `
  <!-- Base64 Video Payload -->
  <script>
    ${base64Line}
    window.base64Video = base64Video;
  </script>

  <!-- Modular Storefront Logic Binds -->
  <script src="/ecommerce-core.js"></script>
</body>
</html>
`;

const finalHtml = htmlHeaderAndBody + cleanScripts;

// 7. Write the clean html back
fs.writeFileSync(targetPath, finalHtml, 'utf8');
console.log('[Success] Storefront HTML programmatically refactored and merged successfully.');
console.log('=========================================================================');
