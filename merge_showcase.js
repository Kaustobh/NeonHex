const fs = require('fs');
const path = require('path');

const showcasePath = path.join(__dirname, 'video-scrubbing-showcase.html');
const templatePath = path.join(__dirname, 'cyberpunk-tumbler-commerce2.html');

console.log('=========================================================================');
search_base64();

function search_base64() {
  console.log('[Step 1] Loading video-scrubbing-showcase.html to extract Base64...');
  const showcaseContent = fs.readFileSync(showcasePath, 'utf8');
  
  // Extract Base64 variable line
  const lines = showcaseContent.split('\n');
  let base64String = '';
  
  for (let line of lines) {
    if (line.trim().startsWith('const base64Video = "data:video')) {
      const startIdx = line.indexOf('"') + 1;
      const endIdx = line.lastIndexOf('"');
      base64String = line.substring(startIdx, endIdx);
      break;
    }
  }

  if (!base64String) {
    console.error('[Error] Could not find the Base64 variable inside showcase file.');
    process.exit(1);
  }
  
  console.log(`[Success] Extracted Base64 payload (Length: ${base64String.length} characters)`);
  mergeTemplate(base64String);
}

function mergeTemplate(base64String) {
  console.log('[Step 2] Reading cyberpunk-tumbler-commerce2.html...');
  let templateContent = fs.readFileSync(templatePath, 'utf8');

  // Normalize line endings to LF (\n) to make replacements perfectly cross-platform
  templateContent = templateContent.replace(/\r\n/g, '\n');

  // =========================================================================
  // A. CSS Injection
  // =========================================================================
  console.log('[Step 3] Appending CSS overrides to style tag...');
  const closingStyleTag = '</style>';
  const customCSS = `
    /* --- GSAP VIDEO SCROLL SCRUBBING ENGINE --- */
    .video-scroll-engine {
      position: relative;
      height: 350vh;
      background: var(--bg);
    }
    .video-sticky-core {
      position: sticky;
      top: 0;
      width: 100%;
      height: 100vh;
      z-index: 0;
      overflow: hidden;
    }
    .video-sticky-core video {
      width: 100%;
      height: 100%;
      object-fit: cover;
      will-change: transform;
    }
    .video-hud-vignette {
      position: absolute;
      inset: 0;
      background: 
        radial-gradient(circle at center, rgba(11, 13, 18, 0.2) 0%, rgba(11, 13, 18, 0.85) 85%),
        linear-gradient(180deg, rgba(11, 13, 18, 0.5) 0%, transparent 20%, var(--bg) 100%);
      pointer-events: none;
      z-index: 1;
    }
    .hero {
      position: absolute !important;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh;
      z-index: 2;
      background: transparent !important;
      pointer-events: none;
      display: flex;
      align-items: center;
      padding: 0 !important;
    }
    .hero .container {
      width: 100%;
    }
    .hero-copy, .hero-actions, .hero-visual {
      pointer-events: auto !important;
    }
    .hero-stage {
      background: rgba(16, 21, 32, 0.65) !important;
      backdrop-filter: blur(12px) !important;
      -webkit-backdrop-filter: blur(12px) !important;
    }
    /* Prefers reduced motion overrides */
    @media (prefers-reduced-motion: reduce) {
      .video-scroll-engine {
        height: 100vh !important;
      }
      .hero {
        position: relative !important;
        height: 100vh !important;
      }
      .video-sticky-core video {
        animation: none !important;
      }
    }
  `;
  
  templateContent = templateContent.replace(closingStyleTag, `${customCSS}\n  ${closingStyleTag}`);

  // =========================================================================
  // B. HTML Wrapping
  // =========================================================================
  console.log('[Step 4] Injecting HTML structure for video scrubbing...');
  const heroOpening = '<section class="hero" id="home">';
  const heroWrapperOpening = `
    <div class="video-scroll-engine">
      <div class="video-sticky-core">
        <video id="cyber-bg-video" playsinline muted preload="auto" disablepictureinpicture controlslist="nodownload nofullscreen noremoteplayback">
          <source src="assets/videos/cyberpunk-bg-720p.mp4" type="video/mp4">
        </video>
        <div class="video-hud-vignette"></div>
      </div>
      <section class="hero" id="home">
  `;
  
  templateContent = templateContent.replace(heroOpening, heroWrapperOpening);

  // Close the wrapper directly after the Hero section ends
  // We locate the very first </section> in the file, which is guaranteed to be the hero's closing tag.
  const lines = templateContent.split('\n');
  let wrapperClosed = false;

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim() === '</section>') {
      lines[i] = `    </section>\n    </div>`;
      wrapperClosed = true;
      console.log(`[Step 5] Closed video-scroll-engine container at template line index ${i}`);
      break;
    }
  }

  if (!wrapperClosed) {
    console.error('[Error] Could not find the closing tag for the hero section.');
    process.exit(1);
  }

  templateContent = lines.join('\n');

  // =========================================================================
  // C. Script Tag Insertion
  // =========================================================================
  console.log('[Step 6] Appending GSAP & video scrubbing scripts before </body>...');
  const closingBodyTag = '</body>';
  
  const customScriptBlock = `
  <!-- GSAP & ScrollTrigger CDN Libraries -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

  <script>
    // =========================================================================
    // 📺 DEPLOYED BASE64 VIDEO DATA PAYLOAD
    // =========================================================================
    const base64Video = "${base64String}";
    const fallbackVideoUrl = "https://assets.mixkit.co/videos/preview/mixkit-futuristic-subway-station-with-neon-lights-42526-large.mp4";

    document.addEventListener("DOMContentLoaded", () => {
      // Register GSAP ScrollTrigger plugin
      gsap.registerPlugin(ScrollTrigger);

      const video = document.getElementById("cyber-bg-video");
      if (!video) return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Force video parameters
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.removeAttribute("controls");

      // Decouple Base64 into a high-performance local Blob URL
      function loadVideoAsset() {
        if (base64Video && base64Video.trim().startsWith("data:video")) {
          try {
            const parts = base64Video.split(",");
            const byteString = atob(parts[1]);
            const mimeString = parts[0].split(":")[1].split(";")[0];

            const ab = new ArrayBuffer(byteString.length);
            const ia = new Uint8Array(ab);
            for (let i = 0; i < byteString.length; i++) {
              ia[i] = byteString.charCodeAt(i);
            }

            const blob = new Blob([ab], { type: mimeString });
            const blobUrl = URL.createObjectURL(blob);
            video.src = blobUrl;
            console.log("Successfully loaded Base64 video payload.");
          } catch (e) {
            console.warn("Base64 string decode failed, falling back to network source.", e);
            video.src = fallbackVideoUrl;
          }
        } else {
          video.src = fallbackVideoUrl;
        }
        video.load();
      }

      loadVideoAsset();

      // Lifecycle hooks to handle system sync
      video.addEventListener("loadedmetadata", () => {
        initScrollScrubEngine();
      });

      // Prevent native iOS media popup hijacks
      const preventPopupHijack = (e) => { e.preventDefault(); };
      video.addEventListener("webkitbeginfullscreen", preventPopupHijack);
      video.addEventListener("webkitendfullscreen", preventPopupHijack);

      // Core scroll scrubbing logic
      function initScrollScrubEngine() {
        const duration = video.duration;
        if (!duration || isNaN(duration)) return;

        // Reset playhead safely
        video.currentTime = 0.0001;

        // Respect prefers-reduced-motion
        if (prefersReducedMotion) {
          video.currentTime = 0;
          return;
        }

        // Set up the ScrollTrigger scrubbing timeline
        gsap.to(video, {
          scrollTrigger: {
            trigger: ".video-scroll-engine",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2, // Smooth seek easing
            pin: false, // Relies on sticky core wrapper
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;
              const targetTime = progress * duration;
              video.currentTime = Math.max(0.0001, Math.min(targetTime, duration - 0.01));
            }
          }
        });
      }

      if (video.readyState >= 3) {
        initScrollScrubEngine();
      }
    });
  </script>
  `;

  templateContent = templateContent.replace(closingBodyTag, `${customScriptBlock}\n${closingBodyTag}`);

  // Re-apply original CRLF line endings if desired, or keep as LF (recommended for modern web compatibility)
  fs.writeFileSync(templatePath, templateContent, 'utf8');
  console.log('[Success] Successfully restructured and merged template cyberpunk-tumbler-commerce2.html');
  console.log('=========================================================================');
}
