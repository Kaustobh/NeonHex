import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { saveCustomBuild } from '../../../../lib/postgres';

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      shellFinish,
      glowColor,
      monogram = '',
      hasStrap = false,
      hasStrawLid = false,
      hasCoaster = false
    } = body;

    // =========================================================================
    // 🔍 1. INPUT VALIDATION PIPELINE
    // =========================================================================

    if (!shellFinish || !glowColor) {
      return NextResponse.json(
        { error: 'Fields shellFinish and glowColor are strictly required.' },
        { status: 400 }
      );
    }

    // Constraint check: Monogram / engraving must be maximum 12 characters
    if (monogram.length > 12) {
      return NextResponse.json(
        { error: `Engraving monogram exceeds maximum length constraint of 12 characters. Length: ${monogram.length}` },
        { status: 400 }
      );
    }

    // =========================================================================
    // 💸 2. DYNAMIC PRICING CALCULATION (PAISE BIGINT INTEGRITY)
    // =========================================================================

    const BASE_PRICE_PAISE = 349900n; // ₹3,499 in Paise
    const STRAP_PRICE_PAISE = 29900n; // +₹299 in Paise
    const STRAW_LID_PRICE_PAISE = 24900n; // +₹249 in Paise
    const COASTER_PRICE_PAISE = 39900n; // +₹399 in Paise
    const ENGRAVING_SURCHARGE_PAISE = 19900n; // +₹199 in Paise

    let total = BASE_PRICE_PAISE;

    if (hasStrap) total += STRAP_PRICE_PAISE;
    if (hasStrawLid) total += STRAW_LID_PRICE_PAISE;
    if (hasCoaster) total += COASTER_PRICE_PAISE;
    if (monogram.trim()) total += ENGRAVING_SURCHARGE_PAISE;

    // =========================================================================
    // 🔑 3. DETERMINISTIC SHA-256 SIGNATURE GENERATION
    // =========================================================================
    // Create a unique deterministic signature based on exact configuration values.
    // This allows identical configurations to share a unique, verifiable hash signature.
    const configHash = crypto
      .createHash('sha256')
      .update(
        JSON.stringify({
          shellFinish,
          glowColor,
          monogram: monogram.trim(),
          hasStrap,
          hasStrawLid,
          hasCoaster,
          totalPricePaise: total.toString()
        })
      )
      .digest('hex');

    // Assemble database payload
    const buildPayload = {
      id: configHash,
      shellFinish,
      glowColor,
      monogram: monogram.trim(),
      hasStrap,
      hasStrawLid,
      hasCoaster,
      totalPricePaise: total.toString() // BigInt values converted to string for relational compatibility
    };

    // =========================================================================
    // 💾 4. PERSIST TO STORAGE INTERFACE
    // =========================================================================
    const savedBuild = await saveCustomBuild(buildPayload);

    return NextResponse.json({
      success: true,
      signature: configHash,
      message: 'Custom configuration saved successfully in database registry.',
      data: {
        id: savedBuild.id,
        shellFinish: savedBuild.shell_finish || savedBuild.shellFinish,
        glowColor: savedBuild.glow_color || savedBuild.glowColor,
        monogram: savedBuild.monogram,
        hasStrap: savedBuild.has_strap || savedBuild.hasStrap,
        hasStrawLid: savedBuild.has_straw_lid || savedBuild.hasStrawLid,
        hasCoaster: savedBuild.has_coaster || savedBuild.hasCoaster,
        totalPricePaise: savedBuild.total_price_paise || savedBuild.totalPricePaise,
        totalPriceINR: (Number(savedBuild.total_price_paise || savedBuild.totalPricePaise) / 100).toLocaleString('en-IN', {
          style: 'currency',
          currency: 'INR'
        })
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Save build API error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing configurator transaction.' },
      { status: 500 }
    );
  }
}
