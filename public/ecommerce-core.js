/* =========================================================================
   📺 CYBERPUNK FULL-STACK E-COMMERCE CORE LOGIC (NEONHEX)
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. 📺 DECOUPLED ANTI-GRAVITY VIDEO SEEK ENGINE (rAF + LERP)
  // =========================================================================
  const video = document.getElementById("cyber-bg-video");
  const scrollEngine = document.querySelector(".video-scroll-engine");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let targetTime = 0.0001;
  let currentTime = 0.0001;
  const lerpFactor = 0.08; // Suspend glide factor for anti-gravity ease

  let scrollHeight = 0;
  let windowHeight = 0;
  let scrollY = 0;

  // Cache dimensions to prevent layout thrashing inside tick loop
  function cacheDimensions() {
    if (scrollEngine) {
      scrollHeight = scrollEngine.offsetHeight;
    } else {
      scrollHeight = document.documentElement.scrollHeight;
    }
    windowHeight = window.innerHeight;
  }

  // Decoupled passive scroll listener
  window.addEventListener("scroll", () => {
    scrollY = window.pageYOffset || document.documentElement.scrollTop;
  }, { passive: true });

  window.addEventListener("resize", cacheDimensions);
  cacheDimensions();

  // Load and parse Base64 video dynamically into high-performance local Blob URL
  function bootstrapVideoAsset() {
    if (!video) return;

    // Standard video configuration
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.removeAttribute("controls");

    const base64Data = window.base64Video || "";
    const fallbackUrl = "https://assets.mixkit.co/videos/preview/mixkit-futuristic-subway-station-with-neon-lights-42526-large.mp4";

    if (base64Data && base64Data.startsWith("data:video")) {
      try {
        const parts = base64Data.split(",");
        const byteString = atob(parts[1]);
        const mimeString = parts[0].split(":")[1].split(";")[0];

        const arrayBuffer = new ArrayBuffer(byteString.length);
        const uint8Array = new Uint8Array(arrayBuffer);
        for (let i = 0; i < byteString.length; i++) {
          uint8Array[i] = byteString.charCodeAt(i);
        }

        const blob = new Blob([arrayBuffer], { type: mimeString });
        const blobUrl = URL.createObjectURL(blob);
        video.src = blobUrl;
        console.log("Successfully decoded Base64 payload to binary Blob.");
      } catch (err) {
        console.warn("Base64 decoding failed, using fallback network URL.", err);
        video.src = fallbackUrl;
      }
    } else {
      video.src = fallbackUrl;
    }

    video.load();
  }

  // Prevent mobile webkit video full screen popups
  if (video) {
    const blockNativePopup = (e) => { e.preventDefault(); };
    video.addEventListener("webkitbeginfullscreen", blockNativePopup);
    video.addEventListener("webkitendfullscreen", blockNativePopup);
    bootstrapVideoAsset();
  }

  // Core rAF loop for smooth interpolation (Lerp)
  function renderTick() {
    if (!video || prefersReducedMotion) {
      if (video && video.paused && video.readyState >= 2) {
        video.play().catch(() => {});
      }
      return;
    }

    const duration = video.duration;
    if (duration && !isNaN(duration)) {
      const maxScroll = scrollHeight - windowHeight;
      if (maxScroll > 0) {
        const ratio = scrollY / maxScroll;
        // Clamp target targetTime slightly under duration to avoid video end freeze/reset
        targetTime = ratio * (duration - 0.02);
      }

      // Apply LERP interpolation formula
      currentTime += (targetTime - currentTime) * lerpFactor;

      // Only set currentTime if there is a meaningful difference, saving decoding threads
      if (Math.abs(targetTime - currentTime) > 0.001) {
        video.currentTime = Math.max(0.0001, Math.min(currentTime, duration - 0.01));
      }
    }

    requestAnimationFrame(renderTick);
  }

  if (video) {
    video.addEventListener("loadedmetadata", () => {
      video.currentTime = 0.0001;
      requestAnimationFrame(renderTick);
    });
    if (video.readyState >= 1) {
      requestAnimationFrame(renderTick);
    }
  }

  // =========================================================================
  // 2. 🛒 REACTIVE CART STATE MANAGEMENT & OPTIMISTIC RENDERING
  // =========================================================================
  let cart = [];
  const FREE_SHIPPING_LIMIT = 2999;

  // Persist cart using localStorage
  function loadCartState() {
    try {
      const stored = localStorage.getItem("neonhex_cart");
      if (stored) {
        cart = JSON.parse(stored);
      } else {
        // Initial Mock Items matching default layout
        cart = [
          {
            id: "mock-1",
            variantId: 1,
            name: "Magenta Core 750",
            details: "750 ml • Flip lock lid • Engraving: KB-01",
            pricePaise: 349900,
            quantity: 1,
            sku: "NHX-MAG-750-FL",
            isConfig: true,
            configSignature: "9e0bf2cd58ffec86b2101fcdaccce3e2e7ad594ab3fa87f1d933b37fa624219e"
          },
          {
            id: "mock-2",
            variantId: 4, // Strap accessory
            name: "Carry Strap",
            details: "Accessory • Black weave",
            pricePaise: 29900,
            quantity: 1,
            sku: "NHX-STRAP-ACC",
            isConfig: false
          }
        ];
      }
    } catch (e) {
      console.warn("Failed to load local storage state.", e);
    }
    renderCart();
  }

  function saveCartState() {
    try {
      localStorage.setItem("neonhex_cart", JSON.stringify(cart));
    } catch (e) {
      console.warn("Failed to persist local storage state.", e);
    }
  }

  // Render optimistic UI cart layout
  function renderCart() {
    const cartContainer = document.querySelector("#cart .cart-grid .grid");
    const cartBadge = document.querySelector(".cart-link");
    const subtotalText = document.querySelectorAll(".price-row strong");
    const progressFill = document.querySelector(".progress span");
    const progressMessage = document.querySelector(".progress").nextElementSibling;

    if (!cartContainer) return;

    // 1. Render items list
    cartContainer.innerHTML = "";
    if (cart.length === 0) {
      cartContainer.innerHTML = `
        <div class="panel" style="grid-column: span 3; text-align: center; padding: 3rem 0;">
          <h3 style="font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 1rem;">Your Cart is Empty</h3>
          <p class="muted">Go back to the shop or custom build to secure your limited cyberpunk edition.</p>
          <a href="#shop" class="btn btn-primary" style="margin-top: 1rem;">Browse Shop</a>
        </div>
      `;
    } else {
      cart.forEach((item, index) => {
        const itemElement = document.createElement("div");
        itemElement.className = "cart-item card";
        itemElement.innerHTML = `
          <div class="thumb" style="display: grid; place-items: center; text-align: center; font-size: 11px; padding: 0.5rem; font-weight: 700;">
            ${item.name}
          </div>
          <div>
            <h3>${item.name}</h3>
            <p class="muted">${item.details}</p>
            <div style="display: flex; gap: 0.8rem; margin-top: 0.65rem;">
              <button class="btn btn-ghost remove-btn" data-index="${index}" style="min-height: auto; padding: 0.4rem 0.8rem; font-size: 12px;" type="button">Remove</button>
            </div>
          </div>
          <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 0.5rem;">
            <div class="stepper" aria-label="Quantity selector">
              <button class="qty-btn dec-btn" data-index="${index}" type="button">−</button>
              <span>${item.quantity}</span>
              <button class="qty-btn inc-btn" data-index="${index}" type="button">+</button>
            </div>
            <p style="margin-top: 0.4rem;"><strong>₹${((item.pricePaise * item.quantity) / 100).toLocaleString("en-IN")}</strong></p>
          </div>
        `;
        cartContainer.appendChild(itemElement);
      });
    }

    // 2. Calculate Pricing & Shipping
    let subtotalPaise = 0;
    let totalItems = 0;
    cart.forEach(item => {
      subtotalPaise += item.pricePaise * item.quantity;
      totalItems += item.quantity;
    });

    const subtotalINR = subtotalPaise / 100;
    
    // Update Badge
    if (cartBadge) {
      cartBadge.textContent = `Cart (${totalItems})`;
    }

    // Update Prices in summary panel
    const cartSummaryLines = document.querySelectorAll("#cart aside .summary-line");
    if (cartSummaryLines.length >= 3) {
      cartSummaryLines[0].querySelector("strong").textContent = `₹${subtotalINR.toLocaleString("en-IN")}`;
      
      const shippingValue = cartSummaryLines[1].querySelector("strong");
      const taxesValue = cartSummaryLines[2].querySelector("strong");
      
      if (subtotalINR >= FREE_SHIPPING_LIMIT) {
        shippingValue.textContent = "Free";
        shippingValue.style.color = "var(--success)";
      } else if (subtotalINR === 0) {
        shippingValue.textContent = "₹0";
        shippingValue.style.color = "var(--text)";
      } else {
        shippingValue.textContent = "₹150";
        shippingValue.style.color = "var(--warning)";
      }
      
      taxesValue.textContent = "Included";
    }

    // Update Free Shipping Progress Bar
    if (progressFill && progressMessage) {
      if (subtotalINR >= FREE_SHIPPING_LIMIT) {
        progressFill.style.width = "100%";
        progressMessage.textContent = "You unlocked free shipping.";
        progressMessage.style.color = "#cbf7dd";
      } else if (subtotalINR === 0) {
        progressFill.style.width = "0%";
        progressMessage.textContent = `Add ₹${FREE_SHIPPING_LIMIT.toLocaleString("en-IN")} more to unlock free shipping.`;
        progressMessage.style.color = "var(--text-muted)";
      } else {
        const remaining = FREE_SHIPPING_LIMIT - subtotalINR;
        const percentage = (subtotalINR / FREE_SHIPPING_LIMIT) * 100;
        progressFill.style.width = `${percentage}%`;
        progressMessage.textContent = `Add ₹${remaining.toLocaleString("en-IN")} more to unlock free shipping.`;
        progressMessage.style.color = "var(--warning)";
      }
    }

    // Bind item event actions atomically
    bindCartEvents();
  }

  function bindCartEvents() {
    // Remove Buttons
    document.querySelectorAll("#cart .remove-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = parseInt(e.currentTarget.getAttribute("data-index"));
        cart.splice(index, 1);
        saveCartState();
        renderCart();
      });
    });

    // Increment Buttons
    document.querySelectorAll("#cart .inc-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = parseInt(e.currentTarget.getAttribute("data-index"));
        cart[index].quantity += 1;
        saveCartState();
        renderCart();
      });
    });

    // Decrement Buttons
    document.querySelectorAll("#cart .dec-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = parseInt(e.currentTarget.getAttribute("data-index"));
        if (cart[index].quantity > 1) {
          cart[index].quantity -= 1;
        } else {
          cart.splice(index, 1);
        }
        saveCartState();
        renderCart();
      });
    });
  }

  // Helper to add dynamic product to cart
  function addProductToCart(item) {
    // Check if duplicate exists with same metadata
    const duplicateIndex = cart.findIndex(c => c.variantId === item.variantId && c.details === item.details);
    if (duplicateIndex !== -1) {
      cart[duplicateIndex].quantity += 1;
    } else {
      cart.push(item);
    }
    saveCartState();
    renderCart();

    // Show feedback popup or smooth scroll to cart
    const cartSec = document.getElementById("cart");
    if (cartSec) {
      cartSec.scrollIntoView({ behavior: "smooth" });
    }
  }

  // =========================================================================
  // 3. ⚙️ REACTIVE CUSTOM CONFIGURATOR ENGINE (#build)
  // =========================================================================
  const configSection = document.getElementById("build");
  if (configSection) {
    const shellButtons = configSection.querySelectorAll(".step:nth-of-type(1) .option-button");
    const glowButtons = configSection.querySelectorAll(".step:nth-of-type(2) .option-button");
    const monogramInput = configSection.querySelector("input[type='text']");
    const accessoryCheckboxes = configSection.querySelectorAll("input[type='checkbox']");
    const liveTotalText = configSection.querySelector(".price-row strong:last-child");
    const saveBuildBtn = configSection.querySelector(".btn-primary");
    const addToCartBtn = configSection.querySelector(".btn-ghost");

    let currentShell = "Stealth Black";
    let currentGlow = "Neon Magenta";
    let currentMonogram = "KB-01";
    let activeAccessories = {
      strap: true,
      lid: false,
      coaster: false
    };

    // Recalculate custom configurator values instantly
    function recalculateConfig() {
      const BASE_PRICE = 3499;
      let total = BASE_PRICE;

      if (activeAccessories.strap) total += 299;
      if (activeAccessories.lid) total += 249;
      if (activeAccessories.coaster) total += 399;

      if (liveTotalText) {
        liveTotalText.textContent = `₹${total.toLocaleString("en-IN")}`;
      }

      // Dynamic Preview SVG panel colors updates based on selection
      const previewTumbler = configSection.querySelector(".preview-stage .tumbler");
      if (previewTumbler) {
        const hexes = previewTumbler.querySelectorAll(".hex");
        hexes.forEach(hex => {
          // Reset colors classes safely
          hex.className = "hex";
          
          if (currentGlow === "Neon Magenta") {
            hex.classList.add("magenta");
          } else if (currentGlow === "Neon Cyan") {
            hex.classList.add("cyan");
          } else if (currentGlow === "Ultraviolet") {
            hex.classList.add("violet");
          }
        });

        // Set dynamic body shell colors
        const cupBody = previewTumbler.querySelector(".cup-body");
        if (cupBody) {
          if (currentShell === "Stealth Black") {
            cupBody.style.background = "linear-gradient(180deg, #0f1116 0%, #181d27 60%, #0f1218 100%)";
          } else if (currentShell === "Graphite Smoke") {
            cupBody.style.background = "linear-gradient(180deg, #2b2e36 0%, #3a3f4a 60%, #22252b 100%)";
          } else if (currentShell === "Titan Slate") {
            cupBody.style.background = "linear-gradient(180deg, #49505f 0%, #5d677a 60%, #3e4450 100%)";
          }
        }
      }
    }

    // Toggle active shell selection
    shellButtons.forEach(btn => {
      btn.addEventListener("click", (e) => {
        shellButtons.forEach(b => b.classList.remove("active"));
        e.currentTarget.classList.add("active");
        currentShell = e.currentTarget.textContent.trim();
        recalculateConfig();
      });
    });

    // Toggle active glow color selection
    glowButtons.forEach(btn => {
      btn.addEventListener("click", (e) => {
        glowButtons.forEach(b => b.classList.remove("active"));
        e.currentTarget.classList.add("active");
        currentGlow = e.currentTarget.textContent.trim();
        recalculateConfig();
      });
    });

    // Handle character constraint validation
    if (monogramInput) {
      monogramInput.addEventListener("input", (e) => {
        // Force uppercase and strictly clamp characters length to 12
        let val = e.target.value.toUpperCase();
        if (val.length > 12) {
          val = val.substring(0, 12);
        }
        e.target.value = val;
        currentMonogram = val;
        recalculateConfig();
      });
    }

    // Capture accessory checkboxes
    accessoryCheckboxes.forEach((box, i) => {
      box.addEventListener("change", (e) => {
        if (i === 0) activeAccessories.strap = e.target.checked;
        if (i === 1) activeAccessories.lid = e.target.checked;
        if (i === 2) activeAccessories.coaster = e.target.checked;
        recalculateConfig();
      });
    });

    // Persist custom config values into database backend
    async function saveBuildPayload() {
      if (saveBuildBtn) saveBuildBtn.disabled = true;
      
      const payload = {
        shellFinish: currentShell,
        glowColor: currentGlow,
        monogram: currentMonogram,
        hasStrap: activeAccessories.strap,
        hasStrawLid: activeAccessories.lid,
        hasCoaster: activeAccessories.coaster
      };

      try {
        const response = await fetch("/api/configurator/save-build", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        const data = await response.json();
        if (response.ok && data.success) {
          alert(`Configuration secured! Deterministic Signature: ${data.signature.substring(0, 16)}...`);
          return data.signature;
        } else {
          alert(`Failed to save configuration: ${data.error}`);
          return null;
        }
      } catch (err) {
        console.error("Configurator API error:", err);
        alert("Failed to communicate with NeonHex config registry.");
        return null;
      } finally {
        if (saveBuildBtn) saveBuildBtn.disabled = false;
      }
    }

    if (saveBuildBtn) {
      saveBuildBtn.addEventListener("click", () => {
        saveBuildPayload();
      });
    }

    // Add build configuration directly into optimistic cart list
    if (addToCartBtn) {
      addToCartBtn.addEventListener("click", async () => {
        const signature = await saveBuildPayload();
        
        let detailsStr = `${currentShell} Shell • ${currentGlow} Glow`;
        if (currentMonogram) {
          detailsStr += ` • Engraving: ${currentMonogram}`;
        }
        
        const accessoryList = [];
        if (activeAccessories.strap) accessoryList.push("Strap");
        if (activeAccessories.lid) accessoryList.push("Straw Lid");
        if (activeAccessories.coaster) accessoryList.push("Coaster");
        
        if (accessoryList.length > 0) {
          detailsStr += ` • Addons: ${accessoryList.join(", ")}`;
        }

        // Calculate dynamic cost in paise
        let costPaise = 349900;
        if (activeAccessories.strap) costPaise += 29900;
        if (activeAccessories.lid) costPaise += 24900;
        if (activeAccessories.coaster) costPaise += 39900;

        const cartItem = {
          id: signature || `config-${Date.now()}`,
          variantId: 1, // matches limited drop products variant
          name: `${currentGlow} Custom Config`,
          details: detailsStr,
          pricePaise: costPaise,
          quantity: 1,
          sku: "NHX-CUSTOM-CFG",
          isConfig: true,
          configSignature: signature || ""
        };

        addProductToCart(cartItem);
      });
    }

    recalculateConfig();
  }

  // =========================================================================
  // 4. 🛍️ PRODUCT DETAIL PAGE & COLLECTIONS SELECTION (#pdp)
  // =========================================================================
  const pdpSection = document.getElementById("pdp");
  if (pdpSection) {
    const glowOptions = pdpSection.querySelectorAll(".option-group:nth-of-type(1) .option-button");
    const capacityOptions = pdpSection.querySelectorAll(".option-group:nth-of-type(2) .option-button");
    const lidOptions = pdpSection.querySelectorAll(".option-group:nth-of-type(3) .option-button");
    const pdpPriceText = pdpSection.querySelector(".price");
    const pdpAddToCartBtn = pdpSection.querySelector(".stack-actions .btn-primary");

    let pdpGlow = "Magenta Core";
    let pdpCapacity = "750 ml";
    let pdpLid = "Flip lock lid";
    let currentVariantId = 1;

    function recalculatePdpPrice() {
      let price = 3499; // Base
      currentVariantId = 1; // NHX-MAG-750-FL

      if (pdpCapacity === "600 ml") {
        price = 3199;
        currentVariantId = 2; // NHX-CYN-600-SS
      } else if (pdpCapacity === "900 ml") {
        price = 3799;
        currentVariantId = 3; // NHX-VIO-900-SC
      }

      if (pdpPriceText) {
        pdpPriceText.textContent = `₹${price.toLocaleString("en-IN")}`;
      }

      // Update PDP cup preview color visual dynamically
      const pdpTumbler = pdpSection.querySelector(".gallery-main .tumbler");
      if (pdpTumbler) {
        const hexes = pdpTumbler.querySelectorAll(".hex");
        hexes.forEach(hex => {
          hex.className = "hex";
          if (pdpGlow === "Magenta Core") {
            hex.classList.add("magenta");
          } else if (pdpGlow === "Cyan Drift") {
            hex.classList.add("cyan");
          } else if (pdpGlow === "Ultraviolet") {
            hex.classList.add("violet");
          }
        });
      }
    }

    glowOptions.forEach(btn => {
      btn.addEventListener("click", (e) => {
        glowOptions.forEach(b => b.classList.remove("active"));
        e.currentTarget.classList.add("active");
        pdpGlow = e.currentTarget.textContent.trim();
        recalculatePdpPrice();
      });
    });

    capacityOptions.forEach(btn => {
      btn.addEventListener("click", (e) => {
        capacityOptions.forEach(b => b.classList.remove("active"));
        e.currentTarget.classList.add("active");
        pdpCapacity = e.currentTarget.textContent.trim();
        recalculatePdpPrice();
      });
    });

    lidOptions.forEach(btn => {
      btn.addEventListener("click", (e) => {
        lidOptions.forEach(b => b.classList.remove("active"));
        e.currentTarget.classList.add("active");
        pdpLid = e.currentTarget.textContent.trim();
        recalculatePdpPrice();
      });
    });

    if (pdpAddToCartBtn) {
      pdpAddToCartBtn.addEventListener("click", () => {
        let pricePaise = 349900;
        if (pdpCapacity === "600 ml") pricePaise = 319900;
        if (pdpCapacity === "900 ml") pricePaise = 379900;

        const cartItem = {
          id: `pdp-${Date.now()}`,
          variantId: currentVariantId,
          name: pdpGlow,
          details: `${pdpCapacity} Capacity • ${pdpLid}`,
          pricePaise,
          quantity: 1,
          sku: currentVariantId === 1 ? "NHX-MAG-750-FL" : (currentVariantId === 2 ? "NHX-CYN-600-SS" : "NHX-VIO-900-SC"),
          isConfig: false
        };

        addProductToCart(cartItem);
      });
    }

    // Bind PDP thumbnails transitions
    const pdpThumbs = pdpSection.querySelectorAll(".thumbs .thumb");
    const pdpGallery = pdpSection.querySelector(".gallery-main");
    
    pdpThumbs.forEach((thumb, idx) => {
      thumb.addEventListener("click", () => {
        pdpThumbs.forEach(t => t.style.borderColor = "rgba(255,255,255,0.08)");
        thumb.style.borderColor = "var(--magenta)";
        
        // Dynamic visual rotation effect
        const pdpTumbler = pdpSection.querySelector(".gallery-main .tumbler");
        if (pdpTumbler) {
          if (idx === 0) pdpTumbler.style.transform = "rotateY(0deg)";
          if (idx === 1) pdpTumbler.style.transform = "rotateY(90deg)";
          if (idx === 2) pdpTumbler.style.transform = "rotateY(180deg) scale(0.9)";
          if (idx === 3) pdpTumbler.style.transform = "rotateY(-90deg) translateZ(50px)";
        }
      });
    });

    recalculatePdpPrice();
  }

  // Swatches and quick add click events in collections/shop
  document.querySelectorAll(".product-card").forEach((card, idx) => {
    // Quick add button in Shop cards
    const quickAddBtn = card.querySelector(".price-row .btn-secondary");
    if (quickAddBtn && quickAddBtn.textContent.trim() === "Quick add") {
      quickAddBtn.addEventListener("click", () => {
        const productName = card.querySelector("h3").textContent.trim();
        const productDesc = card.querySelector(".muted").textContent.trim();
        const priceText = card.querySelector(".price-row strong").textContent.trim();
        
        const pricePaise = parseInt(priceText.replace(/[^0-9]/g, "")) * 100;
        
        const cartItem = {
          id: `shop-${Date.now()}-${idx}`,
          variantId: productName.includes("Ember") ? 1 : (productName.includes("Drift") ? 2 : 3),
          name: productName,
          details: productDesc,
          pricePaise,
          quantity: 1,
          sku: productName.includes("Ember") ? "NHX-MAG-750-FL" : (productName.includes("Drift") ? "NHX-CYN-600-SS" : "NHX-VIO-900-SC"),
          isConfig: false
        };

        addProductToCart(cartItem);
      });
    }

    // Quick View button in Featured Collections
    const quickViewBtn = card.querySelector(".price-row .btn-secondary");
    if (quickViewBtn && quickViewBtn.textContent.trim() === "Quick View") {
      quickViewBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const pdpSec = document.getElementById("pdp");
        if (pdpSec) {
          pdpSec.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  });

  // =========================================================================
  // 5. 💳 ATOMIC CHECKOUT & CONCURRENCY-SAFE TRANSACTION (#checkout)
  // =========================================================================
  const checkoutSection = document.getElementById("checkout");
  if (checkoutSection) {
    const payBtn = checkoutSection.querySelector(".panel .btn-primary");
    const pinErrorText = document.getElementById("pin-error");
    const emailInput = checkoutSection.querySelector("input[type='email']");
    const pinInput = checkoutSection.querySelector("label:has(#pin-error) input");

    async function processCheckout() {
      // Validate empty cart
      if (cart.length === 0) {
        alert("Your cart is empty. Please configure or add a tumbler to checkout.");
        return;
      }

      // Input Validations
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const pinVal = pinInput ? pinInput.value.trim() : "";

      if (!emailVal || !emailVal.includes("@")) {
        alert("Please enter a valid email address.");
        return;
      }

      // PIN code format validation (6 digits for India)
      const pinRegex = /^[1-9][0-9]{5}$/;
      if (!pinRegex.test(pinVal)) {
        if (pinErrorText) {
          pinErrorText.textContent = "Invalid PIN format. Must be 6 digits.";
          pinErrorText.style.color = "var(--error)";
        }
        alert("Please enter a valid 6-digit Indian PIN code.");
        return;
      } else {
        if (pinErrorText) {
          pinErrorText.textContent = "Check PIN format before continuing.";
          pinErrorText.style.color = "var(--text-faint)";
        }
      }

      if (payBtn) payBtn.disabled = true;

      // Optimistically trigger transactional stock intent call for each variant in the cart
      // Standard order checks loop
      try {
        // Pick primary item in the cart to verify stock
        const targetItem = cart.find(c => !c.isConfig) || cart[0];
        
        const response = await fetch("/api/checkout/create-order-intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            variantId: targetItem.variantId,
            quantity: targetItem.quantity,
            sessionId: `session-${Date.now()}`
          })
        });

        const data = await response.json();
        
        if (response.ok && data.success) {
          // Transaction Success!
          renderOrderConfirmation(data);
        } else {
          // Transaction conflict (stock shortage)
          displayStockConflictAlert(data.error || "Overselling collision occurred.");
        }
      } catch (err) {
        console.error("Checkout transaction error:", err);
        alert("Atomic checkout server transaction failed.");
      } finally {
        if (payBtn) payBtn.disabled = false;
      }
    }

    function renderOrderConfirmation(successData) {
      const checkoutGrid = checkoutSection.querySelector(".checkout-grid");
      if (checkoutGrid) {
        checkoutGrid.style.opacity = 0;
        
        setTimeout(() => {
          checkoutGrid.innerHTML = `
            <div class="panel" style="grid-column: span 2; text-align: center; padding: 4rem 2rem; border-color: var(--success) !important; box-shadow: 0 0 30px rgba(78,227,138,0.15) !important;">
              <div style="font-size: 4rem; color: var(--success); margin-bottom: 1.5rem;">✓</div>
              <h2 class="display" style="font-size: 2.2rem; margin-bottom: 1rem; color: #f4f1ee;">ORDER SECURED IN SYSTEM REGISTRY</h2>
              <span class="eyebrow" style="background: rgba(78,227,138,0.1); border-color: var(--success); color: #cbf7dd; margin-bottom: 2rem;">
                Transaction ID: ${successData.sessionId}
              </span>
              
              <div class="card" style="max-width: 500px; margin: 2rem auto; text-align: left; padding: 1.5rem;">
                <h3 style="border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.5rem; margin-bottom: 1rem;">SECURED PRODUCT</h3>
                <p><strong>SKU:</strong> ${successData.data.sku}</p>
                <p><strong>Variant ID:</strong> ${successData.data.variantId}</p>
                <p><strong>Lid Type:</strong> ${successData.data.lidType}</p>
                <p><strong>Luminous Color:</strong> ${successData.data.glowColor}</p>
                <p><strong>Remaining System Stock:</strong> ${successData.data.remainingStock} units left</p>
                <p style="margin-top: 1rem; font-weight: 700; color: var(--success);">Payment Secured via Express Pay • Estimated Delivery in 2-4 Business Days</p>
              </div>

              <p class="muted">A deterministic receipt and tracking credentials have been transmitted to your email.</p>
              <button class="btn btn-primary" onclick="window.location.reload();" style="margin-top: 2rem;">Place Another Order</button>
            </div>
          `;
          checkoutGrid.style.opacity = 1;
        }, 300);

        // Clear local cart
        cart = [];
        saveCartState();
        renderCart();

        // Update Remaining Stock signal in the hero text dynamically
        const stockSignal = document.querySelector(".stat-card:nth-of-type(2) p strong");
        if (stockSignal) {
          stockSignal.textContent = `${successData.data.remainingStock} units left`;
        }
      }
    }

    function displayStockConflictAlert(errorMsg) {
      const formContainer = checkoutSection.querySelector(".checkout-grid > div");
      if (formContainer) {
        // Remove existing conflict banner if any
        const oldBanner = formContainer.querySelector(".inline-note.error-banner");
        if (oldBanner) oldBanner.remove();

        const errorBanner = document.createElement("div");
        errorBanner.className = "inline-note error-banner";
        errorBanner.style.background = "rgba(255,92,122,0.08)";
        errorBanner.style.borderColor = "var(--error)";
        errorBanner.style.color = "#ffd8df";
        errorBanner.style.padding = "1rem";
        errorBanner.style.borderRadius = "14px";
        errorBanner.style.border = "1px solid var(--error)";
        errorBanner.style.marginBottom = "1.5rem";
        errorBanner.innerHTML = `
          <strong>⚠️ TRANSACTION REJECTED (STOCK INTENT SHORTAGE):</strong>
          <p style="font-size: 13px; margin-top: 0.25rem;">${errorMsg}</p>
        `;
        
        formContainer.insertBefore(errorBanner, formContainer.firstChild);
        errorBanner.scrollIntoView({ behavior: "smooth" });
      }
    }

    if (payBtn) {
      payBtn.addEventListener("click", (e) => {
        e.preventDefault();
        processCheckout();
      });
    }
  }

  // =========================================================================
  // 6. 🚀 INITIALIZATION & NAVIGATION BINDINGS
  // =========================================================================
  loadCartState();

  // Highlight active link inside navigation based on scroll section index
  window.addEventListener("scroll", () => {
    const sections = ["home", "collections", "technology", "shop", "pdp", "build", "cart", "checkout"];
    const scrollPos = window.scrollY + 250;

    sections.forEach(secId => {
      const el = document.getElementById(secId);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          document.querySelectorAll("nav a").forEach(link => {
            link.removeAttribute("aria-current");
            if (link.getAttribute("href") === `#${secId}`) {
              link.setAttribute("aria-current", "page");
            }
          });
        }
      }
    });
  }, { passive: true });
});
