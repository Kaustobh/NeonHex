import { NextResponse } from 'next/server';
import { getArtist, updateArtist } from '../../../lib/db';

export async function GET() {
  try {
    const artist = await getArtist();
    return NextResponse.json(artist);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve artist profile' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    // Parse and Update directly (no authentication check as requested for zero-friction showcase)
    const body = await request.json();
    const updated = await updateArtist(body);

    return NextResponse.json({ success: true, artist: updated });
  } catch (error) {
    console.error('Update artist error:', error);
    return NextResponse.json({ error: 'Failed to update artist profile' }, { status: 500 });
  }
}

