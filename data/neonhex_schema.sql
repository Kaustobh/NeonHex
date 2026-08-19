-- PostgreSQL DDL for NEONHEX Cyberpunk E-Commerce Platform
-- Designed with BigInt Paise pricing to prevent floating-point calculation bugs.

BEGIN;

-- 1. Products Table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    base_price_paise BIGINT NOT NULL CHECK (base_price_paise >= 0), -- Base price in Paise (₹1 = 100 Paise)
    image_url VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Product Variants Table
CREATE TABLE IF NOT EXISTS product_variants (
    id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    glow_color VARCHAR(30) NOT NULL, -- e.g., 'Magenta', 'Cyan', 'Violet'
    capacity_ml INTEGER NOT NULL,    -- e.g., 600, 750, 900
    lid_type VARCHAR(50) NOT NULL,    -- e.g., 'Flip lock', 'Slide sip', 'Straw cap'
    stock_count INTEGER NOT NULL DEFAULT 0 CHECK (stock_count >= 0),
    sku VARCHAR(100) UNIQUE NOT NULL,
    price_modifier_paise BIGINT NOT NULL DEFAULT 0, -- Price adjustment relative to base price
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Custom Builds Registry (Configuration Log)
CREATE TABLE IF NOT EXISTS custom_builds (
    id VARCHAR(64) PRIMARY KEY, -- Unique configurator signature / hash
    shell_finish VARCHAR(50) NOT NULL, -- e.g., 'Stealth Black', 'Graphite Smoke'
    glow_color VARCHAR(30) NOT NULL,
    monogram VARCHAR(12) CHECK (char_length(monogram) <= 12), -- strict constraint: max 12 characters
    has_strap BOOLEAN NOT NULL DEFAULT FALSE,
    has_straw_lid BOOLEAN NOT NULL DEFAULT FALSE,
    has_coaster BOOLEAN NOT NULL DEFAULT FALSE,
    total_price_paise BIGINT NOT NULL CHECK (total_price_paise >= 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Active Session Cart Tracker
CREATE TABLE IF NOT EXISTS cart_items (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(128) NOT NULL, -- Session token / UUID
    variant_id INTEGER REFERENCES product_variants(id) ON DELETE CASCADE,
    custom_build_id VARCHAR(64) REFERENCES custom_builds(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_session_item UNIQUE (session_id, variant_id, custom_build_id)
);

-- Indices for performance optimizations on search/join hot paths
CREATE INDEX IF NOT EXISTS idx_variants_product ON product_variants(product_id);
CREATE INDEX IF NOT EXISTS idx_cart_session ON cart_items(session_id);
CREATE INDEX IF NOT EXISTS idx_custom_builds_glow ON custom_builds(glow_color);

COMMIT;
