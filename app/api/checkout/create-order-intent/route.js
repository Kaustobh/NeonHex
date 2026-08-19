import { NextResponse } from 'next/server';
import { createOrderIntent } from '../../../../lib/postgres';

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      variantId,
      quantity = 1,
      sessionId = 'anon-session'
    } = body;

    // =========================================================================
    // 🔍 1. INPUT VALIDATION PIPELINE
    // =========================================================================

    if (!variantId) {
      return NextResponse.json(
        { error: 'Field variantId is strictly required.' },
        { status: 400 }
      );
    }

    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0) {
      return NextResponse.json(
        { error: 'Quantity must be a positive integer greater than 0.' },
        { status: 400 }
      );
    }

    // =========================================================================
    // 🛡️ 2. ATOMIC TRANSACTION & ISOLATION PIPELINE
    // =========================================================================
    // This executes our PG transaction locking rows with FOR UPDATE to completely
    // eliminate race conditions on high-traffic drop periods.
    const result = await createOrderIntent(variantId, qty);

    if (!result.success) {
      // 409 Conflict represents resource level state collision (out of stock)
      return NextResponse.json(
        { 
          success: false, 
          error: result.error,
          code: 'STOCK_SHORTAGE'
        },
        { status: 409 }
      );
    }

    const { updatedVariant } = result;

    return NextResponse.json({
      success: true,
      message: 'Atomic stock verification secured. Order intent registered.',
      sessionId,
      data: {
        variantId: updatedVariant.id,
        sku: updatedVariant.sku,
        glowColor: updatedVariant.glow_color || updatedVariant.glowColor,
        capacityML: updatedVariant.capacity_ml || updatedVariant.capacityML,
        lidType: updatedVariant.lid_type || updatedVariant.lidType,
        remainingStock: updatedVariant.stock_count || updatedVariant.stockCount,
        securedQuantity: qty
      }
    }, { status: 200 });

  } catch (error) {
    console.error('Create order intent API error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing atomic checkout transaction.' },
      { status: 500 }
    );
  }
}
