import { NextResponse } from 'next/server';
import { getRelics, createRelic, updateRelic, deleteRelic } from '../../../lib/db';

export async function GET() {
  try {
    const relics = await getRelics();
    return NextResponse.json(relics);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve relics' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, description, imageSecureUrl } = body;

    if (!title || !description || !imageSecureUrl) {
      return NextResponse.json({ error: 'All fields (title, description, imageSecureUrl) are required.' }, { status: 400 });
    }

    const newRelic = await createRelic({ title, description, imageSecureUrl });
    return NextResponse.json({ success: true, relic: newRelic });
  } catch (error) {
    console.error('Create relic error:', error);
    return NextResponse.json({ error: 'Failed to create relic' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Relic ID query parameter (?id=...) is required.' }, { status: 400 });
    }

    const body = await request.json();
    const updated = await updateRelic(id, body);

    if (!updated) {
      return NextResponse.json({ error: 'Relic not found in matrix database' }, { status: 404 });
    }

    return NextResponse.json({ success: true, relic: updated });
  } catch (error) {
    console.error('Update relic error:', error);
    return NextResponse.json({ error: 'Failed to update relic' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Relic ID query parameter (?id=...) is required.' }, { status: 400 });
    }

    const deleted = await deleteRelic(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Relic not found or failed to delete' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete relic error:', error);
    return NextResponse.json({ error: 'Failed to delete relic' }, { status: 500 });
  }
}

