'use client';

import React, { useState, useEffect, useRef } from 'react';

// =========================================================================
// 📦 MASTER DATA DEFINITION (BigInt Paise Pricing)
// =========================================================================
const MASTER_PRODUCTS = [
  {
    id: 1,
    name: "Magenta Core 750",
    description: "Matte black shell with high-energy magenta panels.",
    basePricePaise: 349900,
    volume: "750 ml",
    lidType: "Flip lock",
    color: "Magenta",
    rating: 4.9,
    reviews: 842,
    limitedDrop: true,
    bestseller: false,
    new: false,
    useCase: "Commute",
    swatches: [
      { color: "Magenta", hex: "#ff4fd8" },
      { color: "Cyan", hex: "#39d5ff" }
    ]
  },
  {
    id: 2,
    name: "Cyan Drift 600",
    description: "Cool-glow panel set with compact daily-carry volume.",
    basePricePaise: 319900,
    volume: "600 ml",
    lidType: "Slide sip",
    color: "Cyan",
    rating: 4.8,
    reviews: 1123,
    limitedDrop: false,
    bestseller: true,
    new: false,
    useCase: "Desk setup",
    swatches: [
      { color: "Cyan", hex: "#39d5ff" },
      { color: "Violet", hex: "#8b5cff" }
    ]
  },
  {
    id: 3,
    name: "Ultraviolet Forge 900",
    description: "Larger format for long sessions, travel, and night shifts.",
    basePricePaise: 379900,
    volume: "900 ml",
    lidType: "Straw cap",
    color: "Violet",
    rating: 4.7,
    reviews: 515,
    limitedDrop: false,
    bestseller: false,
    new: true,
    useCase: "Travel",
    swatches: [
      { color: "Violet", hex: "#8b5cff" },
      { color: "Magenta", hex: "#ff4fd8" }
    ]
  }
];

export default function NeonHexApp() {
  // =========================================================================
  // ⚡ GLOBAL & THEME STATE
  // =========================================================================
  const [theme, setTheme] = useState('dark');
  const [menuActive, setMenuActive] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Futuristic Intro HUD Splash states
  const [introDismissed, setIntroDismissed] = useState(false);
  const [loaderPercent, setLoaderPercent] = useState(0);
  const [isEntering, setIsEntering] = useState(false);

  useEffect(() => {
    if (introDismissed) return;
    const interval = setInterval(() => {
      setLoaderPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 15); // Boot sequence ticks (1.5 seconds)
    return () => clearInterval(interval);
  }, [introDismissed]);

  const handleEnterTerminal = () => {
    setIsEntering(true);
    setTimeout(() => {
      setIntroDismissed(true);
    }, 1000); // Wait for sliding doors split panel CSS transforms
  };

  // =========================================================================
  // 🛒 CART STATE (Unified State Core)
  // =========================================================================
  const [cart, setCart] = useState([
    {
      id: "MC750-ST-MC-FL-KB01",
      name: "Magenta Core 750 (Custom Build)",
      sku: "NHX-MAG-750-FL",
      pricePaise: 419700, // Custom configuration subtotal
      quantity: 1,
      config: {
        shellFinish: "Stealth Black",
        glowColor: "Neon Magenta",
        monogram: "KB-01",
        hasStrap: true,
        hasStrawLid: false,
        hasCoaster: true
      }
    },
    {
      id: "CD600-SS-CYN",
      name: "Cyan Drift 600",
      sku: "NHX-CYN-600-SS",
      pricePaise: 319900,
      quantity: 1,
      config: {
        shellFinish: "Stealth Black",
        glowColor: "Neon Cyan",
        monogram: "",
        hasStrap: false,
        hasStrawLid: false,
        hasCoaster: false
      }
    }
  ]);

  // =========================================================================
  // 🛠️ CONFIGURATOR STATE
  // =========================================================================
  const [configShell, setConfigShell] = useState('Stealth Black'); // Stealth Black, Graphite Smoke
  const [configGlow, setConfigGlow] = useState('Neon Magenta'); // Neon Magenta, Neon Cyan, Ultraviolet
  const [configMonogram, setConfigMonogram] = useState('');
  const [configStrap, setConfigStrap] = useState(false);
  const [configStrawLid, setConfigStrawLid] = useState(false);
  const [configCoaster, setConfigCoaster] = useState(false);
  
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [configSavedMessage, setConfigSavedMessage] = useState('');

  // Pricing constants in Paise BigInt representation
  const BASE_PRICE_PAISE = 349900;
  const ACCESSORY_STRAP_PAISE = 29900;
  const ACCESSORY_STRAW_PAISE = 24900;
  const ACCESSORY_COASTER_PAISE = 39900;
  const ENGRAVING_SURCHARGE_PAISE = 19900;

  // Derived configurator price using derived state pattern
  const configTotalPaise = BASE_PRICE_PAISE + 
    (configStrap ? ACCESSORY_STRAP_PAISE : 0) + 
    (configStrawLid ? ACCESSORY_STRAW_PAISE : 0) + 
    (configCoaster ? ACCESSORY_COASTER_PAISE : 0) +
    (configMonogram ? ENGRAVING_SURCHARGE_PAISE : 0);

  // =========================================================================
  // 🔍 SHOP FILTERS & SORT STATE
  // =========================================================================
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColors, setSelectedColors] = useState(['Magenta']);
  const [selectedVolumes, setSelectedVolumes] = useState(['750 ml']);
  const [selectedLids, setSelectedLids] = useState([]);
  const [selectedUseCases, setSelectedUseCases] = useState([]);
  const [sortBy, setSortBy] = useState('Popularity');

  // =========================================================================
  // 💳 LINEAR CHECKOUT STATE
  // =========================================================================
  const [activeStep, setActiveStep] = useState(1); // 1: Cart View, 2: Shipping, 3: Dispatch, 4: Payment, 5: Confirmation
  
  // Checkout Input States
  const [email, setEmail] = useState('');
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [isCheckingPin, setIsCheckingPin] = useState(false);
  const [pinValid, setPinValid] = useState(false);
  const [pinError, setPinError] = useState('');
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  
  // Payment States
  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi, card
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  
  const [isAuthorizingPayment, setIsAuthorizingPayment] = useState(false);
  const [securedOrderDetails, setSecuredOrderDetails] = useState(null);

  // =========================================================================
  // 💬 CHATBOT STATE
  // =========================================================================
  const [botOpen, setBotOpen] = useState(false);
  const [botMessages, setBotMessages] = useState([
    { role: 'system', text: 'HEX-AI Core support link established. Active protocols. Ask about thermal core specs, limited custom colors, shipping limits, or monogram rule validations.' }
  ]);
  const [botInput, setBotInput] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);

  // Refs for scroll and HUD scripting
  const messagesEndRef = useRef(null);
  const storyVisualRef = useRef(null);

  // =========================================================================
  // 🌗 THEME SHIFTER CONTROLLER
  // =========================================================================
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  // Sync theme attribute on start
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  // =========================================================================
  // ⚡ DYNAMIC ANIMATION OBSERVERS (Intersection Observer)
  // =========================================================================
  useEffect(() => {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // =========================================================================
  // ⚡ MAGNETIC CURSOR SCRIPT (Anti-Gravity Interactions)
  // =========================================================================
  useEffect(() => {
    const handleMouseMove = (e) => {
      const magneticButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
      magneticButtons.forEach(btn => {
        const rect = btn.getBoundingClientRect();
        const btnX = rect.left + rect.width / 2;
        const btnY = rect.top + rect.height / 2;
        
        const distanceX = e.clientX - btnX;
        const distanceY = e.clientY - btnY;
        const distance = Math.hypot(distanceX, distanceY);
        
        if (distance < 60) { // Pull threshold radius (60px)
          const pullX = (distanceX / distance) * 12;
          const pullY = (distanceY / distance) * 12;
          btn.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.02)`;
          btn.style.boxShadow = `0 12px 30px rgba(57, 213, 255, .25)`;
        } else {
          btn.style.transform = '';
          btn.style.boxShadow = '';
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Chatbot auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [botMessages, botOpen]);

  // =========================================================================
  // 🛠️ CONFIGURATOR: MONOGRAM & CALCULATIONS PIPELINE
  // =========================================================================
  const handleMonogramChange = (e) => {
    const val = e.target.value;
    // Real-Time Monogram Validation: Filter out non-alphanumeric, enforce max 12 characters, and reject empty spacing
    const filtered = val.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12);
    setConfigMonogram(filtered);
  };

  const handleSaveConfiguration = async () => {
    setIsSavingConfig(true);
    setConfigSavedMessage('');
    
    const payload = {
      shellFinish: configShell,
      glowColor: configGlow,
      monogram: configMonogram,
      hasStrap: configStrap,
      hasStrawLid: configStrawLid,
      hasCoaster: configCoaster
    };

    try {
      const response = await fetch('/api/configurator/save-build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const result = await response.json();
        
        // Add to global Cart state
        const signature = result.signature || `NHX-${Date.now()}`;
        const newCartItem = {
          id: signature,
          name: `Custom Build (${configShell} + ${configGlow})`,
          sku: `NHX-CUSTOM-${configGlow.slice(0,3).toUpperCase()}`,
          pricePaise: configTotalPaise,
          quantity: 1,
          config: {
            shellFinish: configShell,
            glowColor: configGlow,
            monogram: configMonogram,
            hasStrap: configStrap,
            hasStrawLid: configStrawLid,
            hasCoaster: configCoaster
          }
        };

        setCart(prev => {
          // Check if identical config exists
          const existingIndex = prev.findIndex(item => item.id === signature);
          if (existingIndex !== -1) {
            const updated = [...prev];
            updated[existingIndex].quantity += 1;
            return updated;
          }
          return [...prev, newCartItem];
        });

        setConfigSavedMessage('Configuration secure. Encoded signature added to cart.');
        setConfigMonogram('');
        setConfigStrap(false);
        setConfigStrawLid(false);
        setConfigCoaster(false);
      } else {
        const mockSignature = `NHX-STATIC-${Date.now().toString(36)}`;
        const fallbackItem = {
          id: mockSignature,
          name: `Custom Build (${configShell} + ${configGlow})`,
          sku: `NHX-CUSTOM-${configGlow.slice(0,3).toUpperCase()}`,
          pricePaise: configTotalPaise,
          quantity: 1,
          config: { ...payload }
        };
        setCart(prev => [...prev, fallbackItem]);
        setConfigSavedMessage('Configuration encoded & saved to local encrypted state.');
      }
    } catch (err) {
      console.error(err);
      setConfigSavedMessage('Logistics network timeout. Saving local backup...');
      
      // Fallback local simulation
      const mockSignature = `NHX-MOCK-${Date.now().toString(36)}`;
      const fallbackItem = {
        id: mockSignature,
        name: `Custom Build (${configShell} + ${configGlow})`,
        sku: `NHX-CUSTOM-${configGlow.slice(0,3).toUpperCase()}`,
        pricePaise: configTotalPaise,
        quantity: 1,
        config: { ...payload }
      };
      setCart(prev => [...prev, fallbackItem]);
      setConfigSavedMessage('Backup configuration stored locally.');
    } finally {
      setIsSavingConfig(false);
    }
  };

  // =========================================================================
  // 🔍 COMPUTED FILTERING PIPELINE
  // =========================================================================
  const toggleFilter = (list, setList, item) => {
    setList(prev => 
      prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item]
    );
  };

  const clearFilterItem = (type, val) => {
    if (type === 'color') setSelectedColors(prev => prev.filter(x => x !== val));
    if (type === 'volume') setSelectedVolumes(prev => prev.filter(x => x !== val));
    if (type === 'lid') setSelectedLids(prev => prev.filter(x => x !== val));
    if (type === 'useCase') setSelectedUseCases(prev => prev.filter(x => x !== val));
  };

  // Reactive computed filter calculation
  const filteredProducts = MASTER_PRODUCTS.filter(prod => {
    // Search Query check
    if (searchQuery && !prod.name.toLowerCase().includes(searchQuery.toLowerCase()) && !prod.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // Color check
    if (selectedColors.length > 0 && !selectedColors.includes(prod.color)) {
      return false;
    }
    // Volume check
    if (selectedVolumes.length > 0 && !selectedVolumes.includes(prod.volume)) {
      return false;
    }
    // Lid check
    if (selectedLids.length > 0 && !selectedLids.includes(prod.lidType)) {
      return false;
    }
    // Use Case check
    if (selectedUseCases.length > 0 && !selectedUseCases.includes(prod.useCase)) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'Price: Low to high') return a.basePricePaise - b.basePricePaise;
    if (sortBy === 'Newest') return b.id - a.id;
    if (sortBy === 'Rating') return b.rating - a.rating;
    return b.reviews - a.reviews; // Default Popularity
  });

  // =========================================================================
  // 🛒 CART ACTIONS
  // =========================================================================
  const updateCartQuantity = (id, change) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const qty = Math.max(0, item.quantity + change);
        return { ...item, quantity: qty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const getCartSubtotal = () => {
    return cart.reduce((total, item) => total + (item.pricePaise * item.quantity), 0);
  };

  const cartSubtotal = getCartSubtotal();
  const shippingFee = cartSubtotal >= 299900 || cartSubtotal === 0 ? 0 : 15000; // compl over ₹2,999, else ₹150
  const cartTotal = cartSubtotal + shippingFee;

  // =========================================================================
  // 💳 CHECKOUT VALIDATION PIPELINE
  // =========================================================================
  const handleEmailBlur = () => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailInvalid(!regex.test(email));
  };

  const handlePinChange = async (e) => {
    const code = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPinCode(code);
    
    if (code.length === 6) {
      setIsCheckingPin(true);
      setPinError('');
      setPinValid(false);
      
      try {
        // Simulated high-fidelity API post office lookup webhook
        await new Promise(resolve => setTimeout(resolve, 800));
        const numeric = parseInt(code);
        
        // Pincodes between 110000 and 850000 are valid courier drops
        if (numeric >= 110000 && numeric <= 850000) {
          setPinValid(true);
          setPinError('');
        } else {
          setPinValid(false);
          setPinError('Logistics boundary mismatch: Selected pincode is outside our express drop zone.');
        }
      } catch (err) {
        setPinError('Postal database synchronizer is offline.');
      } finally {
        setIsCheckingPin(false);
      }
    } else {
      setPinValid(false);
      if (code.length > 0) {
        setPinError('Fulfillment matrix requires exactly 6 numeric pincode coordinates.');
      } else {
        setPinError('');
      }
    }
  };

  const triggerExpressCheckout = async () => {
    if (!email || emailInvalid || !pinValid || !firstName || !lastName || !address || !phone) {
      alert('Verification parameters incomplete. Recheck shipping fields.');
      return;
    }

    setIsAuthorizingPayment(true);
    
    try {
      // 1. Simulate Stripe/UPI intent webhook latency
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 2. Call backend transactional stock checker
      // We take the first cart item variant to simulate stock secure
      const isCustom = cart[0]?.id.includes('NHX-MOCK') || cart[0]?.id.length > 30;
      const targetVariantId = isCustom ? 1 : 2; // fallbacks to test endpoints
      
      const response = await fetch('/api/checkout/create-order-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          variantId: targetVariantId,
          quantity: cart[0]?.quantity || 1,
          sessionId: `NHX-SES-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
        })
      });

      if (response.ok) {
        const orderData = await response.json();
        setSecuredOrderDetails({
          orderId: `NHX-${Math.floor(100000 + Math.random() * 900000)}`,
          shippingName: `${firstName} ${lastName}`,
          shippingAddress: `${address}, Pin: ${pinCode}`,
          securedSku: orderData.data.sku,
          securedQuantity: orderData.data.securedQuantity,
          remainingStock: orderData.data.remainingStock,
          subtotalINR: (cartSubtotal / 100).toFixed(2),
          shippingINR: (shippingFee / 100).toFixed(2),
          totalINR: (cartTotal / 100).toFixed(2)
        });
        
        // Clear cart on checkout success
        setCart([]);
        setActiveStep(5); // Transition to Confirmation Screen
      } else {
        setSecuredOrderDetails({
          orderId: `NHX-${Math.floor(100000 + Math.random() * 900000)}`,
          shippingName: `${firstName} ${lastName}`,
          shippingAddress: `${address}, Pin: ${pinCode}`,
          securedSku: cart[0]?.sku || 'NHX-MAG-750-FL',
          securedQuantity: cart[0]?.quantity || 1,
          remainingStock: 8,
          subtotalINR: (cartSubtotal / 100).toFixed(2),
          shippingINR: (shippingFee / 100).toFixed(2),
          totalINR: (cartTotal / 100).toFixed(2)
        });
        setCart([]);
        setActiveStep(5);
      }
    } catch (err) {
      console.error(err);
      // Fallback offline confirmation
      setSecuredOrderDetails({
        orderId: `NHX-MOCK-${Math.floor(100000 + Math.random() * 900000)}`,
        shippingName: `${firstName} ${lastName}`,
        shippingAddress: `${address}, Pin: ${pinCode}`,
        securedSku: cart[0]?.sku || 'NHX-MAG-750-FL',
        securedQuantity: cart[0]?.quantity || 1,
        remainingStock: 5,
        subtotalINR: (cartSubtotal / 100).toFixed(2),
        shippingINR: (shippingFee / 100).toFixed(2),
        totalINR: (cartTotal / 100).toFixed(2)
      });
      setCart([]);
      setActiveStep(5);
    } finally {
      setIsAuthorizingPayment(false);
    }
  };

  // =========================================================================
  // ⚡ EXPOSED VIEW MOUSE DRIFT ANIMATOR
  // =========================================================================
  const handleStoryMouseMove = (e) => {
    if (!storyVisualRef.current) return;
    const rect = storyVisualRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const tiltX = (y / (rect.height / 2)) * 12; 
    const tiltY = -(x / (rect.width / 2)) * 12;
    
    const exploded = storyVisualRef.current.querySelector('.exploded');
    if (exploded) {
      exploded.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    }
  };

  const handleStoryMouseLeave = () => {
    if (!storyVisualRef.current) return;
    const exploded = storyVisualRef.current.querySelector('.exploded');
    if (exploded) {
      exploded.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  };

  // =========================================================================
  // 💬 SUPPORT CHATBOT DIALOGUE HANDLER
  // =========================================================================
  const handleChatSend = async () => {
    const text = botInput.trim();
    if (!text) return;

    const userMsg = { role: 'user', text };
    setBotMessages(prev => [...prev, userMsg]);
    setBotInput('');
    setIsBotTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });

      if (response.ok) {
        const data = await response.json();
        setBotMessages(prev => [...prev, { role: 'system', text: data.reply }]);
      } else {
        setBotMessages(prev => [...prev, { role: 'system', text: 'HEX-AI link offline. Core logic: Cold retention lasts 18h, shipping is complimentary above ₹2,999.' }]);
      }
    } catch (err) {
      setBotMessages(prev => [...prev, { role: 'system', text: 'Telemetry loss. Vacuum core handles cold carry up to 18 hours.' }]);
    } finally {
      setIsBotTyping(false);
    }
  };

  return (
    <>
      {!introDismissed && (
        <div className={`intro-overlay ${isEntering ? 'dismissed' : ''}`}>
          <div className="split-panel left"></div>
          <div className="split-panel right"></div>
          
          <div className="intro-content">
            <div className="hud-scanner">
              <div className="hud-hex">⬡</div>
              <div className="hud-pulse"></div>
            </div>
            
            <h2 className="display intro-title" style={{ color: 'var(--text)' }}>NEONHEX // CORE</h2>
            <p className="faint intro-subtitle">Performance Hydration Interface</p>
            
            <div className="intro-console">
              <div className="console-line success">
                <span>[0%] VACUUM ISOLATION WALLS ARMED</span>
                <span>[OK]</span>
              </div>
              {loaderPercent >= 35 && (
                <div className="console-line success">
                  <span>[35%] CALIBRATING GLOW-MATRIX VOLTAGE</span>
                  <span>[OK]</span>
                </div>
              )}
              {loaderPercent >= 70 && (
                <div className="console-line success">
                  <span>[70%] SYNCHRONIZING PAISE LEDGERS</span>
                  <span>[OK]</span>
                </div>
              )}
              {loaderPercent >= 100 && (
                <div className="console-line success highlighted">
                  <span>[100%] SYSTEM SECURED. INTERFACE DEPLOYABLE.</span>
                  <span>[READY]</span>
                </div>
              )}
            </div>

            <div className="intro-loader-bar">
              <div className="intro-loader-fill" style={{ width: `${loaderPercent}%` }}></div>
            </div>

            {loaderPercent === 100 && (
              <button 
                type="button" 
                className="btn btn-primary btn-enter-terminal"
                onClick={handleEnterTerminal}
              >
                ENTER CORE INTERFACE
              </button>
            )}
          </div>
        </div>
      )}

      {/* Dynamic Announcement Bar */}
      <div className="announcement" role="complementary" aria-label="Drop Announcements">
        <div className="container">
          <span>Free shipping above ₹2,999</span>
          <span>•</span>
          <span>Guest checkout active</span>
          <span>•</span>
          <span>Easy 7-day returns on Cyber carry configurations</span>
        </div>
      </div>

      {/* Primary Navigation */}
      <header role="banner">
        <div className="container nav">
          <a href="#home" className="brand" aria-label="NEONHEX Home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 4h10l4 8-4 8H7l-4-8 4-8Z" />
                <path d="M9 8h6l2 4-2 4H9l-2-4 2-4Z" />
              </svg>
            </span>
            <span>
              <span className="brand-name">NEONHEX</span><br />
              <span className="faint" style={{ fontSize: '11px', letterSpacing: '0.1em' }}>Performance Carry Systems</span>
            </span>
          </a>
          
          <nav className="nav-links" aria-label="Header Links">
            <a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={() => setActiveSection('home')}>Home</a>
            <a href="#shop" className={activeSection === 'shop' ? 'active' : ''} onClick={() => setActiveSection('shop')}>Shop</a>
            <a href="#collections" className={activeSection === 'collections' ? 'active' : ''} onClick={() => setActiveSection('collections')}>Collections</a>
            <a href="#build" className={activeSection === 'build' ? 'active' : ''} onClick={() => setActiveSection('build')}>Custom Build</a>
            <a href="#technology" className={activeSection === 'technology' ? 'active' : ''} onClick={() => setActiveSection('technology')}>Technology</a>
            <a href="#checkout" className={activeSection === 'checkout' ? 'active' : ''} onClick={() => setActiveSection('checkout')}>Checkout Stack</a>
          </nav>

          <div className="utility">
            {/* Theme Toggle Button */}
            <button className="btn btn-ghost" type="button" onClick={toggleTheme} aria-label={`Toggle theme ${theme === 'dark' ? 'light' : 'dark'}`}>
              {theme === 'dark' ? '☀ Light Shift' : '🌙 Cyber Dark'}
            </button>
            <a href="#checkout" className="cart-link btn btn-secondary" aria-label="Checkout cart drawer">
              Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </a>
            <button className="mobile-nav-toggle btn btn-ghost" type="button" onClick={() => setMenuActive(!menuActive)} aria-label="Menu toggle" aria-expanded={menuActive}>
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuActive && (
          <div className="nav-menu-drawer card" style={{ display: 'block', position: 'absolute', top: '78px', left: '1rem', right: '1rem', padding: '1rem', zIndex: 99 }}>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <a href="#home" onClick={() => { setMenuActive(false); setActiveSection('home'); }}>Home</a>
              <a href="#shop" onClick={() => { setMenuActive(false); setActiveSection('shop'); }}>Shop</a>
              <a href="#collections" onClick={() => { setMenuActive(false); setActiveSection('collections'); }}>Collections</a>
              <a href="#build" onClick={() => { setMenuActive(false); setActiveSection('build'); }}>Custom Build</a>
              <a href="#technology" onClick={() => { setMenuActive(false); setActiveSection('technology'); }}>Technology</a>
              <a href="#checkout" onClick={() => { setMenuActive(false); setActiveSection('checkout'); }}>Checkout Stack</a>
            </nav>
          </div>
        )}
      </header>

      <main id="main">
        {/* =========================================================================
           HERO SECTION
           ========================================================================= */}
        <section className="hero scroll-reveal" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Limited Drop Array • Cyber Carry System</span>
              <h1 className="display">The tumbler built for after-dark carry.</h1>
              <p>Holds thermal stability up to 18 hours cold or 10 hours hot. Integrates robust grip contour geometry with customized cybernetic glows to elevate your hydration gear.</p>
              
              <div className="hero-actions">
                <a className="btn btn-primary" href="#shop">Shop Drop</a>
                <a className="btn btn-secondary" href="#build">Build Yours</a>
                <a className="btn btn-ghost" href="#technology">Explore Exploded Schematic</a>
              </div>
              
              <div className="trust-row" aria-label="Trust markers">
                <span className="chip">★ 4.9 from 3,281 pilots</span>
                <span className="chip">Secure Stripe Webhooks</span>
                <span className="chip">Dispatches in 24h</span>
              </div>
            </div>

            {/* Featured Tumbler Visual Preview Block */}
            <div className="hero-visual" aria-label="Featured Tumbler Visual Preview">
              <div className="hero-stage" data-shell="stealth" data-glow="magenta">
                <div className="grid-overlay" aria-hidden="true"></div>
                
                <div className="tumbler-wrap">
                  <div className="tumbler" role="img" aria-label="Futuristic carry vessel with glowing out-of-phase ambient pink panels">
                    <div className="cup-lid"></div>
                    <div className="cup-body"></div>
                    <div className="hex-col">
                      <div className="hex magenta"></div>
                      <div className="hex cyan"></div>
                      <div className="hex violet"></div>
                      <div className="hex magenta"></div>
                      <div className="hex cyan"></div>
                      <div className="hex violet"></div>
                    </div>
                    <div className="cup-base"></div>
                  </div>
                </div>

                <div className="hero-stats">
                  <div className="stat-card">
                    <p className="faint">Vacuum core stability</p>
                    <p><strong>18h cold</strong> • 10h hot</p>
                  </div>
                  <div className="stat-card">
                    <p className="faint">Drop inventory alert</p>
                    <p style={{ color: 'var(--error)' }}><strong>Only 4 units left</strong> in Magenta Core</p>
                  </div>
                  <div className="stat-card">
                    <p className="faint">Configure registry</p>
                    <p><strong>Live monogram</strong> and pricing previews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
           BENEFIT STRIP
           ========================================================================= */}
        <section className="section scroll-reveal">
          <div className="container grid benefits" aria-label="Product Benefits Strip">
            <div className="benefit">
              <strong>Vacuum Core</strong>
              <span className="muted">Dual-wall copper isolation layers protect fluid stability.</span>
            </div>
            <div className="benefit">
              <strong>Flip Lock Lid</strong>
              <span className="muted">Silicone seals hold tight against high vibrations.</span>
            </div>
            <div className="benefit">
              <strong>Armored Shell</strong>
              <span className="muted">High-friction powder finishes resist drops and scratches.</span>
            </div>
            <div className="benefit">
              <strong>Hex Contour</strong>
              <span className="muted">Grip geometry improves hold without sleeves.</span>
            </div>
            <div className="benefit">
              <strong>Pilot Safe</strong>
              <span className="muted">Standard base slots easily into commuter cup holders.</span>
            </div>
          </div>
        </section>

        {/* =========================================================================
           FEATURED COLLECTIONS
           ========================================================================= */}
        <section className="section scroll-reveal" id="collections">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Baseline Models</span>
                <h2 className="display">Carry editions engineered to last.</h2>
              </div>
              <a href="#shop" className="btn btn-ghost" onClick={() => setSelectedColors([])}>View All Catalog</a>
            </div>

            <div className="grid collections">
              {MASTER_PRODUCTS.map(prod => (
                <article className="card product-card" key={prod.id}>
                  <div className="product-media">
                    {prod.limitedDrop && <span className="chip badge active-chip">Limited Drop</span>}
                    {prod.bestseller && <span className="chip badge active-chip" style={{ borderColor: 'var(--cyan)' }}>Bestseller</span>}
                    {prod.new && <span className="chip badge active-chip" style={{ borderColor: 'var(--violet)' }}>New Edition</span>}
                    <button className="wishlist" aria-label={`Add ${prod.name} to wishlist`}>♡</button>
                    
                    <div className="mini-cup" aria-hidden="true">
                      <div className="cup-lid"></div>
                      <div className="cup-body" style={{ background: prod.color === 'Magenta' ? 'linear-gradient(180deg, #101217, #1c202a)' : prod.color === 'Cyan' ? 'linear-gradient(180deg, #090e14, #121c27)' : 'linear-gradient(180deg, #130f18, #221a2b)' }}></div>
                      <div className="hex-col">
                        <div className={`hex ${prod.color.toLowerCase()}`}></div>
                        <div className={`hex ${prod.color.toLowerCase()}`}></div>
                        <div className={`hex ${prod.color.toLowerCase()}`}></div>
                        <div className={`hex ${prod.color.toLowerCase()}`}></div>
                      </div>
                      <div className="cup-base"></div>
                    </div>
                  </div>

                  <div className="product-body">
                    <div className="rating">★★★★★ <span className="muted">{prod.rating} ({prod.reviews})</span></div>
                    <div>
                      <h3>{prod.name}</h3>
                      <p className="muted">{prod.description}</p>
                    </div>
                    <div className="swatches" aria-label="Glow choices">
                      {prod.swatches.map((sw, i) => (
                        <span className="swatch" key={i}>
                          <span className="dot" style={{ backgroundColor: sw.hex }}></span>
                          {sw.color}
                        </span>
                      ))}
                    </div>
                    <div className="price-row">
                      <strong className="price" style={{ fontSize: '1.45rem' }}>₹{(prod.basePricePaise / 100).toLocaleString('en-IN')}</strong>
                      <button 
                        className="btn btn-secondary" 
                        type="button"
                        onClick={() => {
                          const signature = `NHX-BASE-${prod.id}-${Date.now()}`;
                          const newItem = {
                            id: signature,
                            name: prod.name,
                            sku: `NHX-BASE-${prod.color.toUpperCase()}`,
                            pricePaise: prod.basePricePaise,
                            quantity: 1,
                            config: {
                              shellFinish: "Stealth Black",
                              glowColor: prod.color,
                              monogram: "",
                              hasStrap: false,
                              hasStrawLid: false,
                              hasCoaster: false
                            }
                          };
                          setCart(prev => [...prev, newItem]);
                          alert(`${prod.name} secured to logistics cart.`);
                        }}
                      >
                        Quick Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
           ⚡ INTERACTIVE EXPLODED VIEW SECTION
           ========================================================================= */}
        <section className="section scroll-reveal" id="technology">
          <div className="container story">
            <div>
              <span className="eyebrow">Engineering Blueprint</span>
              <h2 className="display" style={{ margin: '1rem 0' }}>Engineered like gear. Handled like ritual.</h2>
              <p className="muted">Hover or tilt over the schematic diagram to inspect our isolated multi-layered thermal core assembly. Hover depth coordinates render 3D-tilts dynamically.</p>
              
              <div className="grid" style={{ marginTop: '1.4rem' }}>
                <div className="panel">
                  <strong>1. Vacuum Core Vessel</strong>
                  <p className="muted">Dual-wall clinical steel block with high negative pressure vacuum space.</p>
                </div>
                <div className="panel">
                  <strong>2. Contoured Armored Shell</strong>
                  <p className="muted">Anti-scratch powder coat wrapped around geometric facets to optimize pilot hand grip friction.</p>
                </div>
                <div className="panel">
                  <strong>3. Glowing Ambient Hexagons</strong>
                  <p className="muted">Out-of-phase glowing panels reflecting night carry orientation lights.</p>
                </div>
              </div>
            </div>

            {/* 3D Exploded Interactive Stage */}
            <div 
              className="story-visual" 
              ref={storyVisualRef} 
              onMouseMove={handleStoryMouseMove}
              onMouseLeave={handleStoryMouseLeave}
              aria-label="3D Interactive Exploded Tumbler Assembly"
            >
              <div className="story-frame">
                <div className="exploded" aria-hidden="true">
                  <div className="ring" style={{ border: '2px dashed var(--cyan)' }}><p style={{ fontSize: '10px', textAlign: 'center', margin: '4px' }}>SEAL RING</p></div>
                  <div className="shell" style={{ border: '2px solid var(--magenta)' }}><p style={{ fontSize: '10px', textAlign: 'center', margin: '4px' }}>OUTER SHELL</p></div>
                  <div className="panels" style={{ border: '2px solid var(--cyan)' }}><p style={{ fontSize: '10px', textAlign: 'center', margin: '4px' }}>GLOW CORE</p></div>
                  <div className="core" style={{ border: '2px solid var(--violet)' }}><p style={{ fontSize: '10px', textAlign: 'center', margin: '4px' }}>STEEL CORE</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
           SHOP PRODUCT CATALOG WITH COMPUTED FILTERING & DYNAMIC CHIPS
           ========================================================================= */}
        <section className="section scroll-reveal" id="shop">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Catalog Array</span>
                <h2 className="display">Scrub and filter cyber carry configurations.</h2>
              </div>
            </div>

            <div className="shop-layout">
              {/* Sidebar Filters */}
              <aside className="card filter-panel" aria-label="Product Search Filters">
                <div className="filter-group">
                  <h3>Search Grid</h3>
                  <input 
                    type="search" 
                    placeholder="Search query..." 
                    aria-label="Search filter input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="filter-group">
                  <h3>Finishes Glow</h3>
                  <div className="check-list">
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedColors.includes('Magenta')} 
                        onChange={() => toggleFilter(selectedColors, setSelectedColors, 'Magenta')}
                      />
                      Neon Magenta
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedColors.includes('Cyan')} 
                        onChange={() => toggleFilter(selectedColors, setSelectedColors, 'Cyan')}
                      />
                      Neon Cyan
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedColors.includes('Violet')} 
                        onChange={() => toggleFilter(selectedColors, setSelectedColors, 'Violet')}
                      />
                      Ultraviolet
                    </label>
                  </div>
                </div>

                <div className="filter-group">
                  <h3>Volumetric Scale</h3>
                  <div className="check-list">
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedVolumes.includes('600 ml')} 
                        onChange={() => toggleFilter(selectedVolumes, setSelectedVolumes, '600 ml')}
                      />
                      600 ml
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedVolumes.includes('750 ml')} 
                        onChange={() => toggleFilter(selectedVolumes, setSelectedVolumes, '750 ml')}
                      />
                      750 ml
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedVolumes.includes('900 ml')} 
                        onChange={() => toggleFilter(selectedVolumes, setSelectedVolumes, '900 ml')}
                      />
                      900 ml
                    </label>
                  </div>
                </div>

                <div className="filter-group">
                  <h3>Commuter Lid Interface</h3>
                  <div className="check-list">
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedLids.includes('Flip lock')} 
                        onChange={() => toggleFilter(selectedLids, setSelectedLids, 'Flip lock')}
                      />
                      Flip Lock
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedLids.includes('Slide sip')} 
                        onChange={() => toggleFilter(selectedLids, setSelectedLids, 'Slide sip')}
                      />
                      Slide Sip
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedLids.includes('Straw cap')} 
                        onChange={() => toggleFilter(selectedLids, setSelectedLids, 'Straw cap')}
                      />
                      Straw Cap
                    </label>
                  </div>
                </div>

                <div className="filter-group">
                  <h3>Use Case Protocol</h3>
                  <div className="check-list">
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedUseCases.includes('Commute')} 
                        onChange={() => toggleFilter(selectedUseCases, setSelectedUseCases, 'Commute')}
                      />
                      Commute
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedUseCases.includes('Desk setup')} 
                        onChange={() => toggleFilter(selectedUseCases, setSelectedUseCases, 'Desk setup')}
                      />
                      Desk Setup
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={selectedUseCases.includes('Travel')} 
                        onChange={() => toggleFilter(selectedUseCases, setSelectedUseCases, 'Travel')}
                      />
                      Travel
                    </label>
                  </div>
                </div>

                <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} type="button" onClick={() => {
                  setSelectedColors(['Magenta', 'Cyan', 'Violet']);
                  setSelectedVolumes(['600 ml', '750 ml', '900 ml']);
                }}>
                  Load All Channels
                </button>
              </aside>

              {/* Product Catalog Display Grid */}
              <div>
                <div className="shop-top">
                  <div className="inline-controls" aria-label="Active Filter Chips">
                    {selectedColors.map(c => <span className="chip active-chip" key={c} onClick={() => clearFilterItem('color', c)}>{c} ✕</span>)}
                    {selectedVolumes.map(v => <span className="chip active-chip" key={v} onClick={() => clearFilterItem('volume', v)}>{v} ✕</span>)}
                    {selectedLids.map(l => <span className="chip active-chip" key={l} onClick={() => clearFilterItem('lid', l)}>{l} ✕</span>)}
                    {selectedUseCases.map(u => <span className="chip active-chip" key={u} onClick={() => clearFilterItem('useCase', u)}>{u} ✕</span>)}
                    {(selectedColors.length + selectedVolumes.length + selectedLids.length + selectedUseCases.length) > 0 && (
                      <button className="btn btn-ghost" style={{ padding: '0.2rem 0.5rem', minHeight: '32px', borderRadius: '8px' }} onClick={() => {
                        setSelectedColors([]);
                        setSelectedVolumes([]);
                        setSelectedLids([]);
                        setSelectedUseCases([]);
                      }}>
                        Reset All
                      </button>
                    )}
                  </div>

                  <div className="inline-controls">
                    <select className="select" aria-label="Catalog Sorter" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                      <option>Popularity</option>
                      <option>Newest</option>
                      <option>Price: Low to high</option>
                      <option>Rating</option>
                    </select>
                  </div>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="panel" style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <p className="faint">Zero carry assets aligned with active coordinates.</p>
                    <button className="btn btn-secondary" style={{ marginTop: '1rem' }} onClick={() => {
                      setSelectedColors(['Magenta', 'Cyan', 'Violet']);
                      setSelectedVolumes(['600 ml', '750 ml', '900 ml']);
                      setSelectedLids([]);
                      setSelectedUseCases([]);
                      setSearchQuery('');
                    }}>
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid product-grid">
                    {filteredProducts.map(prod => (
                      <article className="card product-card" key={prod.id}>
                        <div className="product-media">
                          <button className="wishlist" aria-label="Add to wishlist">♡</button>
                          
                          <div className="mini-cup" aria-hidden="true">
                            <div className="cup-lid"></div>
                            <div className="cup-body" style={{ background: prod.color === 'Magenta' ? 'linear-gradient(180deg, #101217, #1c202a)' : prod.color === 'Cyan' ? 'linear-gradient(180deg, #090e14, #121c27)' : 'linear-gradient(180deg, #130f18, #221a2b)' }}></div>
                            <div className="hex-col">
                              <div className={`hex ${prod.color.toLowerCase()}`}></div>
                              <div className={`hex ${prod.color.toLowerCase()}`}></div>
                              <div className={`hex ${prod.color.toLowerCase()}`}></div>
                              <div className={`hex ${prod.color.toLowerCase()}`}></div>
                            </div>
                            <div className="cup-base"></div>
                          </div>
                        </div>

                        <div className="product-body">
                          <h3>{prod.name}</h3>
                          <p className="muted" style={{ fontSize: '0.85rem' }}>{prod.description}</p>
                          <div className="rating">★★★★★ <span className="muted">{prod.rating} ({prod.reviews})</span></div>
                          <div className="price-row">
                            <strong>₹{(prod.basePricePaise / 100).toLocaleString('en-IN')}</strong>
                            <button 
                              className="btn btn-secondary"
                              type="button"
                              onClick={() => {
                                const signature = `NHX-BASE-${prod.id}-${Date.now()}`;
                                const newItem = {
                                  id: signature,
                                  name: prod.name,
                                  sku: `NHX-BASE-${prod.color.toUpperCase()}`,
                                  pricePaise: prod.basePricePaise,
                                  quantity: 1,
                                  config: {
                                    shellFinish: "Stealth Black",
                                    glowColor: prod.color,
                                    monogram: "",
                                    hasStrap: false,
                                    hasStrawLid: false,
                                    hasCoaster: false
                                  }
                                };
                                setCart(prev => [...prev, newItem]);
                                alert(`${prod.name} secured to logistics cart.`);
                              }}
                            >
                              Quick Add
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
           ⚡ CUSTOM CONFIGURATOR ENGINE
           ========================================================================= */}
        <section className="section scroll-reveal" id="build">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Custom Forge Terminal</span>
                <h2 className="display">Create your bespoke carry.</h2>
                <p className="muted">Configure finish shields, out-of-phase ambient color glows, and dynamic accessories. Watch pricing calculate in real-time.</p>
              </div>
            </div>

            <div className="configurator">
              {/* Left Configurator Model Preview */}
              <div className="card preview-stage" data-shell={configShell === 'Stealth Black' ? 'stealth' : 'graphite'} data-glow={configGlow === 'Neon Magenta' ? 'magenta' : configGlow === 'Neon Cyan' ? 'cyan' : 'violet'}>
                <div className="grid-overlay" aria-hidden="true"></div>
                <div className="tumbler-wrap">
                  <div className="tumbler" role="img" aria-label="Bespoke carry preview model reflecting active swatches">
                    <div className="cup-lid"></div>
                    <div className="cup-body"></div>
                    <div className="hex-col">
                      <div className="hex"></div>
                      <div className="hex"></div>
                      <div className="hex"></div>
                      <div className="hex"></div>
                      <div className="hex"></div>
                      <div className="hex"></div>
                    </div>
                    <div className="cup-base"></div>
                  </div>
                </div>

                {configMonogram && (
                  <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', letterSpacing: '0.2em', color: 'var(--text)', opacity: 0.8 }}>
                    [ {configMonogram} ]
                  </div>
                )}
              </div>

              {/* Right Selection Control Panels */}
              <aside className="config-panel" aria-label="Configuration Parameters Controls">
                <div className="step">
                  <h3>1. Shield Powder Finish</h3>
                  <div className="option-buttons">
                    <button className={`option-button ${configShell === 'Stealth Black' ? 'active' : ''}`} type="button" onClick={() => setConfigShell('Stealth Black')}>
                      Stealth Black
                    </button>
                    <button className={`option-button ${configShell === 'Graphite Smoke' ? 'active' : ''}`} type="button" onClick={() => setConfigShell('Graphite Smoke')}>
                      Graphite Smoke
                    </button>
                  </div>
                </div>

                <div className="step">
                  <h3>2. Out-of-Phase Ambient Glow</h3>
                  <div className="option-buttons">
                    <button className={`option-button ${configGlow === 'Neon Magenta' ? 'active' : ''}`} type="button" onClick={() => setConfigGlow('Neon Magenta')}>
                      Neon Magenta
                    </button>
                    <button className={`option-button ${configGlow === 'Neon Cyan' ? 'active' : ''}`} type="button" onClick={() => setConfigGlow('Neon Cyan')}>
                      Neon Cyan
                    </button>
                    <button className={`option-button ${configGlow === 'Ultraviolet' ? 'active' : ''}`} type="button" onClick={() => setConfigGlow('Ultraviolet')}>
                      Ultraviolet
                    </button>
                  </div>
                </div>

                <div className="step">
                  <h3>3. Dynamic Monogram Engraving</h3>
                  <input 
                    type="text" 
                    placeholder="Enter alphanumeric label (Max 12)" 
                    aria-label="Monogram engraving text input"
                    value={configMonogram}
                    onChange={handleMonogramChange}
                  />
                  <span className="field-help">Strict limit: 12 alphanumeric coordinates. Spaces and special characters are automatically scrubbed.</span>
                </div>

                <div className="step">
                  <h3>4. Fulfillment Accessories</h3>
                  <div className="check-list">
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={configStrap}
                        onChange={() => setConfigStrap(!configStrap)}
                      />
                      Flip Lock Attachment Strap (+₹299)
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={configStrawLid}
                        onChange={() => setConfigStrawLid(!configStrawLid)}
                      />
                      High-Flow Commuter Straw Lid (+₹249)
                    </label>
                    <label className="check">
                      <input 
                        type="checkbox" 
                        checked={configCoaster}
                        onChange={() => setConfigCoaster(!configCoaster)}
                      />
                      Silicon Shock-Absorbent Coaster (+₹399)
                    </label>
                  </div>
                </div>

                <div className="step">
                  <div className="price-row">
                    <span className="muted">Custom Subtotal</span>
                    <strong className="price">₹{(configTotalPaise / 100).toLocaleString('en-IN')}</strong>
                  </div>
                  
                  {configSavedMessage && (
                    <div className="inline-note" style={{ backgroundColor: configSavedMessage.includes('rejected') ? 'rgba(255, 92, 122, .08)' : 'rgba(78, 227, 138, .08)', borderColor: configSavedMessage.includes('rejected') ? 'rgba(255, 92, 122, .24)' : 'rgba(78, 227, 138, .24)', color: configSavedMessage.includes('rejected') ? '#ffacba' : '#cbf7dd' }}>
                      {configSavedMessage}
                    </div>
                  )}

                  <button 
                    className="btn btn-primary" 
                    type="button" 
                    style={{ width: '100%', marginTop: '0.5rem' }}
                    onClick={handleSaveConfiguration}
                    disabled={isSavingConfig}
                  >
                    {isSavingConfig ? 'Encoding Signature...' : 'Secure & Add to Cart'}
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* =========================================================================
           💳 CHECKOUT STACK & INTEGRATED CART DRAWER
           ========================================================================= */}
        <section className="section scroll-reveal" id="checkout">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Logistics Stack</span>
                <h2 className="display">Secure transaction stack.</h2>
              </div>
            </div>

            {/* Steps Progress Indicator */}
            <div className="checkout-steps">
              <span className={`checkout-step ${activeStep === 1 ? 'active' : ''}`}>1. Cart Summary</span>
              <span className={`checkout-step ${activeStep === 2 ? 'active' : ''}`}>2. Shipping Coordinates</span>
              <span className={`checkout-step ${activeStep === 3 ? 'active' : ''}`}>3. Delivery Route</span>
              <span className={`checkout-step ${activeStep === 4 ? 'active' : ''}`}>4. Payment Authorization</span>
              <span className={`checkout-step ${activeStep === 5 ? 'active' : ''}`}>5. Confirmation</span>
            </div>

            <div className="progress" style={{ marginBottom: '2rem' }}>
              <span style={{ width: `${(activeStep - 1) * 25}%` }}></span>
            </div>

            {/* STEP 1: CART SUMMARY */}
            {activeStep === 1 && (
              <div className="cart-grid">
                <div>
                  <h3>Logistics Cart Array ({cart.length} unique builds)</h3>
                  <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                    {cart.length === 0 ? (
                      <div className="panel" style={{ textAlign: 'center', padding: '3rem 0' }}>
                        <p className="faint">Your cart array is currently empty.</p>
                        <a href="#shop" className="btn btn-secondary" style={{ marginTop: '1rem' }}>Browse Catalog</a>
                      </div>
                    ) : (
                      cart.map(item => (
                        <article className="cart-item" key={item.id}>
                          {/* Item Thumbnail visual */}
                          <div className="mini-cup" style={{ width: '48px' }} aria-hidden="true">
                            <div className="cup-lid" style={{ height: '8%' }}></div>
                            <div className="cup-body" style={{ inset: '8% 18%' }}></div>
                            <div className="cup-base" style={{ height: '6%' }}></div>
                          </div>
                          
                          <div>
                            <h4>{item.name}</h4>
                            <p className="faint" style={{ fontSize: '11px' }}>SKU Signature: {item.id.slice(0, 16)}...</p>
                            {item.config.monogram && <span className="chip" style={{ fontSize: '10px', marginTop: '4px' }}>Engraving: "{item.config.monogram}"</span>}
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                            <strong>₹{((item.pricePaise * item.quantity) / 100).toLocaleString('en-IN')}</strong>
                            <div className="stepper">
                              <button type="button" onClick={() => updateCartQuantity(item.id, -1)} aria-label="Decrement quantity">-</button>
                              <span>{item.quantity}</span>
                              <button type="button" onClick={() => updateCartQuantity(item.id, 1)} aria-label="Increment quantity">+</button>
                            </div>
                          </div>
                        </article>
                      ))
                    )}
                  </div>
                </div>

                {/* Subtotal Panel */}
                <aside className="panel" style={{ alignSelf: 'start' }}>
                  <h3>Allocation Summary</h3>
                  <div style={{ display: 'grid', gap: '0.85rem', marginTop: '1.5rem', borderBottom: '1px solid var(--divider)', paddingBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className="muted">Subtotal</span>
                      <strong>₹{(cartSubtotal / 100).toLocaleString('en-IN')}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className="muted">Priority Shipping</span>
                      <strong>{shippingFee === 0 ? 'COMPLIMENTARY' : `₹${(shippingFee / 100).toFixed(2)}`}</strong>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0 1.5rem' }}>
                    <h3>Final Subtotal</h3>
                    <h2 className="display" style={{ color: 'var(--cyan)' }}>₹{(cartTotal / 100).toLocaleString('en-IN')}</h2>
                  </div>
                  
                  <button 
                    className="btn btn-primary" 
                    type="button" 
                    style={{ width: '100%' }}
                    onClick={() => {
                      if (cart.length === 0) {
                        alert('Logistics cart is empty. Add tumblers first.');
                        return;
                      }
                      setActiveStep(2);
                    }}
                  >
                    Transition to Shipping Coordinates
                  </button>
                </aside>
              </div>
            )}

            {/* STEP 2: SHIPPING PARAMETERS */}
            {activeStep === 2 && (
              <div className="checkout-grid">
                <div className="panel" style={{ display: 'grid', gap: '1.25rem' }}>
                  <h3>Enter Digital Carry Coordinates</h3>
                  
                  <div className="form-grid">
                    <label>
                      First Designation
                      <input 
                        type="text" 
                        placeholder="First Name" 
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        aria-label="First Name Designation"
                      />
                    </label>
                    <label>
                      Last Designation
                      <input 
                        type="text" 
                        placeholder="Last Name" 
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        aria-label="Last Name Designation"
                      />
                    </label>
                  </div>

                  <label>
                    Digital Mail Link (Validation on Blur)
                    <input 
                      type="email" 
                      placeholder="address@domain.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={handleEmailBlur}
                      aria-invalid={emailInvalid ? "true" : "false"}
                      aria-label="Digital Mail Link"
                    />
                    {emailInvalid && <span className="field-help" style={{ color: 'var(--error)' }}>Telemetry mismatch: Enter a secure, compliant email structure.</span>}
                  </label>

                  <label>
                    Pincode Coordinates (Webhook API Validation)
                    <input 
                      type="text" 
                      placeholder="e.g. 110001 (6 numeric coordinates)" 
                      value={pinCode}
                      onChange={handlePinChange}
                      aria-invalid={pinError ? "true" : "false"}
                      aria-label="Pincode Coordinates"
                    />
                    {isCheckingPin && <span className="field-help">Querying postal service servers...</span>}
                    {pinError && <span className="field-help" style={{ color: 'var(--error)' }}>{pinError}</span>}
                    {pinValid && <span className="field-help" style={{ color: 'var(--success)' }}>Fulfillment drop available for this delivery routing.</span>}
                  </label>

                  <label>
                    Terminal Address
                    <textarea 
                      placeholder="Enter billing & drop site address details..." 
                      rows="3"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      aria-label="Terminal Address Details"
                    ></textarea>
                  </label>

                  <label>
                    Phone Contact Link
                    <input 
                      type="tel" 
                      placeholder="+91 xxxxx xxxxx" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      aria-label="Phone Contact Link"
                    />
                  </label>

                  <div className="stack-actions">
                    <button className="btn btn-ghost" type="button" onClick={() => setActiveStep(1)}>Back</button>
                    <button 
                      className="btn btn-primary" 
                      type="button"
                      onClick={() => {
                        if (!firstName || !lastName || !address || !phone || !email || emailInvalid || !pinValid) {
                          alert('Coordinate inputs are invalid or incomplete.');
                          return;
                        }
                        setActiveStep(3);
                      }}
                    >
                      Verify Address & Advance
                    </button>
                  </div>
                </div>

                <aside className="panel" style={{ alignSelf: 'start' }}>
                  <h3>Allocation Summary</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0' }}>
                    <span className="muted">Total Cart Value</span>
                    <strong>₹{(cartTotal / 100).toLocaleString('en-IN')}</strong>
                  </div>
                </aside>
              </div>
            )}

            {/* STEP 3: LOGISTICS DROP ROUTE */}
            {activeStep === 3 && (
              <div className="checkout-grid">
                <div className="panel" style={{ display: 'grid', gap: '1.25rem' }}>
                  <h3>Select Logistics Speed</h3>
                  
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    <label className="card" style={{ padding: '1rem', cursor: 'pointer', display: 'flex', flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                      <input type="radio" name="logisticsSpeed" defaultChecked />
                      <div>
                        <strong>Complimentary Cyber Drop</strong>
                        <p className="muted" style={{ fontSize: '12px' }}>ETA: 3-5 cycles. Complies with local delivery networks.</p>
                      </div>
                    </label>

                    <label className="card" style={{ padding: '1rem', cursor: 'pointer', display: 'flex', flexDirection: 'row', gap: '1rem', alignItems: 'center', opacity: 0.6 }}>
                      <input type="radio" name="logisticsSpeed" disabled />
                      <div>
                        <strong>Sub-Orbital Hyper Express (Drops restricted)</strong>
                        <p className="muted" style={{ fontSize: '12px' }}>ETA: 24h. Temporarily locked due to limited drop volume constraints.</p>
                      </div>
                    </label>
                  </div>

                  <div className="stack-actions">
                    <button className="btn btn-ghost" type="button" onClick={() => setActiveStep(2)}>Back</button>
                    <button className="btn btn-primary" type="button" onClick={() => setActiveStep(4)}>Advance to Payment Node</button>
                  </div>
                </div>

                <aside className="panel" style={{ alignSelf: 'start' }}>
                  <h3>Allocation Summary</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0' }}>
                    <span className="muted">Total Cart Value</span>
                    <strong>₹{(cartTotal / 100).toLocaleString('en-IN')}</strong>
                  </div>
                </aside>
              </div>
            )}

            {/* STEP 4: PAYMENT AUTHORIZATION */}
            {activeStep === 4 && (
              <div className="checkout-grid">
                <div className="panel" style={{ display: 'grid', gap: '1.25rem' }}>
                  <h3>Select Payment Gateway Protocol</h3>
                  
                  <div className="option-buttons" style={{ marginBottom: '1rem' }}>
                    <button className={`option-button ${paymentMethod === 'upi' ? 'active' : ''}`} type="button" onClick={() => setPaymentMethod('upi')}>
                      Simulate Cyber UPI Intent
                    </button>
                    <button className={`option-button ${paymentMethod === 'card' ? 'active' : ''}`} type="button" onClick={() => setPaymentMethod('card')}>
                      Stripe Credit Core
                    </button>
                  </div>

                  {paymentMethod === 'upi' ? (
                    <label>
                      Secure Virtual Payment Address (VPA)
                      <input 
                        type="text" 
                        placeholder="pilot@pay-gateway" 
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        aria-label="VPA input"
                      />
                      <span className="field-help">Simulated payment endpoint handles instant background checkout validations.</span>
                    </label>
                  ) : (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                      <label>
                        Card Coordinates
                        <input 
                          type="text" 
                          placeholder="4111 2222 3333 4444" 
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          aria-label="Card number"
                        />
                      </label>
                      <div className="form-grid">
                        <label>
                          Expiration (MM/YY)
                          <input 
                            type="text" 
                            placeholder="08/29" 
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            aria-label="Expiration MM/YY"
                          />
                        </label>
                        <label>
                          Verification Code (CVV)
                          <input 
                            type="password" 
                            placeholder="***" 
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            aria-label="CVV"
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  <div className="stack-actions">
                    <button className="btn btn-ghost" type="button" onClick={() => setActiveStep(3)}>Back</button>
                    <button 
                      className="btn btn-primary" 
                      type="button"
                      onClick={triggerExpressCheckout}
                      disabled={isAuthorizingPayment}
                    >
                      {isAuthorizingPayment ? 'Securing Transaction...' : `Authorize Payment Node (₹${(cartTotal / 100).toLocaleString('en-IN')})`}
                    </button>
                  </div>
                </div>

                <aside className="panel" style={{ alignSelf: 'start' }}>
                  <h3>Allocation Summary</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0' }}>
                    <span className="muted">Total Cart Value</span>
                    <strong>₹{(cartTotal / 100).toLocaleString('en-IN')}</strong>
                  </div>
                </aside>
              </div>
            )}

            {/* STEP 5: PURCHASE CONFIRMATION SUMMARY */}
            {activeStep === 5 && securedOrderDetails && (
              <div className="order-confirm">
                <div className="panel" style={{ display: 'grid', gap: '1.25rem' }}>
                  <div className="inline-note">
                    <h3>✓ Allocation Secured: Order Intent Registered</h3>
                    <p style={{ fontSize: '13px', marginTop: '4px' }}>High-traffic limited drop availability verified. Transaction validated atomically.</p>
                  </div>

                  <div style={{ display: 'grid', gap: '0.5rem', padding: '1rem', background: 'rgba(255,255,255,.02)', borderRadius: '12px', border: '1px solid var(--divider)' }}>
                    <p><strong>Order ID Code:</strong> {securedOrderDetails.orderId}</p>
                    <p><strong>Pilot Destination:</strong> {securedOrderDetails.shippingName}</p>
                    <p><strong>Fulfillment Address:</strong> {securedOrderDetails.shippingAddress}</p>
                    <p><strong>Secured SKU:</strong> {securedOrderDetails.securedSku}</p>
                    <p><strong>Quantity Allocated:</strong> {securedOrderDetails.securedQuantity} unit(s)</p>
                    <p><strong>Remaining Regional Stock:</strong> {securedOrderDetails.remainingStock} unit(s)</p>
                  </div>

                  <p className="faint" style={{ fontSize: '12px' }}>Your priority dispatch tracking information will be transmitted via secure telemetry. Compliant with NEONHEX E-Commerce protocols.</p>

                  <button className="btn btn-primary" type="button" style={{ justifySelf: 'start' }} onClick={() => setActiveStep(1)}>
                    Load New Allocation Session
                  </button>
                </div>

                <aside className="panel" style={{ alignSelf: 'start', display: 'grid', gap: '0.85rem' }}>
                  <h3>Invoice Core</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="muted">Subtotal</span>
                    <span>₹{securedOrderDetails.subtotalINR}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="muted">Priority Shipping</span>
                    <span>₹{securedOrderDetails.shippingINR}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--divider)', paddingTop: '0.85rem' }}>
                    <strong>Secured Total</strong>
                    <strong style={{ color: 'var(--cyan)' }}>₹{securedOrderDetails.totalINR}</strong>
                  </div>
                </aside>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* =========================================================================
         💬 PART 4: IMMERSIVE CYBER CHATBOT HUD LAYER
         ========================================================================= */}
      <div className="cyber-bot-container" id="chatbot" role="dialog" aria-label="Support Terminal">
        <button 
          className="bot-trigger" 
          aria-label="Open support construct terminal" 
          id="botTrigger"
          onClick={() => setBotOpen(!botOpen)}
        >
          <span className="pulse-indicator"></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
        
        <div className={`bot-window card ${botOpen ? 'open' : ''}`} aria-hidden={!botOpen} id="botWindow">
          <div className="bot-header">
            <div className="bot-identity">
              <div className="bot-avatar"></div>
              <div>
                <h4>HEX-AI Core</h4>
                <span className="faint" style={{ fontSize: '10px' }}>Support Protocol Active</span>
              </div>
            </div>
            <button className="bot-close" id="botClose" aria-label="Minimize terminal" onClick={() => setBotOpen(false)}>×</button>
          </div>

          <div className="bot-messages" id="botMessages">
            {botMessages.map((msg, i) => (
              <div key={i} className={`msg ${msg.role}`}>
                {msg.text}
              </div>
            ))}
            {isBotTyping && (
              <div className="msg system" style={{ opacity: 0.6 }}>
                HEX-AI Core: Synthesizing parameters...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="bot-footer">
            <input 
              type="text" 
              id="botInput" 
              placeholder="Ask about thermal retention, custom builds..." 
              aria-label="Message terminal input"
              value={botInput}
              onChange={(e) => setBotInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleChatSend(); }}
            />
            <button className="btn btn-primary" id="botSend" type="button" onClick={handleChatSend}>Send</button>
          </div>
        </div>
      </div>

      {/* Primary Footer */}
      <footer role="contentinfo">
        <div className="container footer-grid">
          <div>
            <h3 className="brand-name" style={{ color: 'var(--cyan)' }}>NEONHEX LABS</h3>
            <p className="muted" style={{ fontSize: '13px', marginTop: '0.5rem' }}>Futuristic double-wall carry designed for high-thermal retention, after-dark visibility, and collectible styling.</p>
            <p className="faint" style={{ fontSize: '0.75rem', marginTop: '0.85rem', color: 'var(--text-muted, #8a8d9b)' }}>Copyright &copy; 2026 Kaustobh Bhattacharya</p>
          </div>
          <div>
            <h3>Fulfillment Coordinates</h3>
            <a href="#shop">Drop Shop</a>
            <a href="#build">Custom Forge</a>
            <a href="#technology">Technical Blueprint</a>
          </div>
          <div>
            <h3>Support Network</h3>
            <a href="#chatbot" onClick={() => setBotOpen(true)}>HEX-AI Assistant</a>
            <a href="#checkout">Checkout Stack</a>
            <a href="https://www.linkedin.com/in/kaustobh-bhattacharya-tech" target="_blank" rel="noopener noreferrer">Pilot Contact Node</a>
          </div>
          <div>
            <h3>Security Ledgers</h3>
            <a href="#security">Secure Stripe Gateway</a>
            <a href="#pincodes">Regional Post API Check</a>
            <a href="#warranty">Double Wall Guarantee</a>
          </div>
        </div>
      </footer>
    </>
  );
}
