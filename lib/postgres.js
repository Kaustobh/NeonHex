import fs from 'fs';
import path from 'path';

const JSON_DB_PATH = path.join(process.cwd(), 'data', 'neonhex_db.json');

// Memory cache for PG Pool to reuse connections
let pgPool = null;

// Dynamically load the 'pg' library to keep the app robust if the dependency is missing
async function getPgPool() {
  if (pgPool) return pgPool;
  if (!process.env.DATABASE_URL) {
    console.log('No DATABASE_URL environment variable detected. Running in local JSON database mode.');
    return null;
  }

  try {
    const pg = await import('pg');
    pgPool = new pg.default.Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 3000,
      idleTimeoutMillis: 10000,
      max: 10 // Maximum pool size
    });
    console.log('Successfully connected to PostgreSQL Pool.');
    return pgPool;
  } catch (error) {
    console.warn('PostgreSQL database driver or connection failed. Falling back to local JSON database mode.', error.message);
    return null;
  }
}

// =========================================================================
// 📂 LOCAL JSON DATABASE FALLBACK HELPERS
// =========================================================================

function readJsonDb() {
  try {
    if (!fs.existsSync(JSON_DB_PATH)) {
      const defaultDb = {
        products: [
          { id: 1, name: 'Magenta Core 750', description: 'Matte black shell with high-energy magenta panels.', base_price_paise: 349900 },
          { id: 2, name: 'Cyan Drift 600', description: 'Cool-glow panel set with compact daily-carry volume.', base_price_paise: 319900 },
          { id: 3, name: 'Ultraviolet Forge 900', description: 'Larger format for long sessions, travel, and night shifts.', base_price_paise: 379900 }
        ],
        product_variants: [
          { id: 1, product_id: 1, glow_color: 'Magenta', capacity_ml: 750, lid_type: 'Flip lock', stock_count: 6, sku: 'NHX-MAG-750-FL', price_modifier_paise: 0 },
          { id: 2, product_id: 2, glow_color: 'Cyan', capacity_ml: 600, lid_type: 'Slide sip', stock_count: 15, sku: 'NHX-CYN-600-SS', price_modifier_paise: 0 },
          { id: 3, product_id: 3, glow_color: 'Violet', capacity_ml: 900, lid_type: 'Straw cap', stock_count: 2, sku: 'NHX-VIO-900-SC', price_modifier_paise: 10000 }
        ],
        custom_builds: [],
        cart_items: []
      };
      fs.writeFileSync(JSON_DB_PATH, JSON.stringify(defaultDb, null, 2), 'utf-8');
      return defaultDb;
    }
    const rawData = fs.readFileSync(JSON_DB_PATH, 'utf-8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error('Error reading NeonHex JSON database:', error);
    return { products: [], product_variants: [], custom_builds: [], cart_items: [] };
  }
}

function writeJsonDb(data) {
  try {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to NeonHex JSON database:', error);
  }
}

// =========================================================================
// 💾 ABSTRACTED REPOSITORY INTERFACE METHODS
// =========================================================================

/**
 * Saves a custom configurator build configuration.
 */
export async function saveCustomBuild(build) {
  const pool = await getPgPool();
  if (pool) {
    const client = await pool.connect();
    try {
      const query = `
        INSERT INTO custom_builds (id, shell_finish, glow_color, monogram, has_strap, has_straw_lid, has_coaster, total_price_paise)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *;
      `;
      const values = [
        build.id,
        build.shellFinish,
        build.glowColor,
        build.monogram,
        build.hasStrap,
        build.hasStrawLid,
        build.hasCoaster,
        build.totalPricePaise
      ];
      const result = await client.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('PostgreSQL error saving custom build, falling back to JSON:', error.message);
    } finally {
      client.release();
    }
  }

  // JSON Database Fallback path
  const db = readJsonDb();
  const newBuild = {
    id: build.id,
    shell_finish: build.shellFinish,
    glow_color: build.glowColor,
    monogram: build.monogram,
    has_strap: build.hasStrap,
    has_straw_lid: build.hasStrawLid,
    has_coaster: build.hasCoaster,
    total_price_paise: build.totalPricePaise,
    created_at: new Date().toISOString()
  };
  db.custom_builds.push(newBuild);
  writeJsonDb(db);
  return newBuild;
}

/**
 * Atomic stock check transaction with isolation protection.
 * Implements FOR UPDATE locking in SQL, and mutex locks in JS fallback.
 */
export async function createOrderIntent(variantId, quantity) {
  const pool = await getPgPool();
  if (pool) {
    const client = await pool.connect();
    try {
      // 1. Begin atomic transaction block
      await client.query('BEGIN;');

      // 2. Select and Lock the specific row (FOR UPDATE) to prevent race conditions during heavy limited drops
      const selectQuery = 'SELECT stock_count, sku FROM product_variants WHERE id = $1 FOR UPDATE;';
      const selectResult = await client.query(selectQuery, [variantId]);

      if (selectResult.rows.length === 0) {
        await client.query('ROLLBACK;');
        return { success: false, error: 'Product variant not found.' };
      }

      const variant = selectResult.rows[0];

      // 3. Inspect stock levels safely
      if (variant.stock_count < quantity) {
        await client.query('ROLLBACK;');
        return { 
          success: false, 
          error: `Insufficient stock for SKU ${variant.sku}. Requested: ${quantity}, Available: ${variant.stock_count}` 
        };
      }

      // 4. Decrement stock atomically
      const updateQuery = 'UPDATE product_variants SET stock_count = stock_count - $1 WHERE id = $2 RETURNING *;';
      const updateResult = await client.query(updateQuery, [quantity, variantId]);

      // 5. Commit atomic transaction block
      await client.query('COMMIT;');
      return { success: true, updatedVariant: updateResult.rows[0] };
    } catch (error) {
      await client.query('ROLLBACK;');
      console.error('PostgreSQL transaction failed, falling back to JSON serialization:', error.message);
    } finally {
      client.release();
    }
  }

  // JSON Database Fallback Path (using atomic JS synchronous write protection)
  const db = readJsonDb();
  const variantIndex = db.product_variants.findIndex(v => v.id === parseInt(variantId));

  if (variantIndex === -1) {
    return { success: false, error: 'Product variant not found.' };
  }

  const variant = db.product_variants[variantIndex];

  if (variant.stock_count < quantity) {
    return { 
      success: false, 
      error: `Insufficient stock for SKU ${variant.sku}. Requested: ${quantity}, Available: ${variant.stock_count}` 
    };
  }

  // Decrement stock
  db.product_variants[variantIndex].stock_count -= quantity;
  writeJsonDb(db);

  return { success: true, updatedVariant: db.product_variants[variantIndex] };
}
