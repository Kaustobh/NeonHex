import { NextResponse } from 'next/server';
import { signToken } from '../../../../lib/auth';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'ElysiumVault2026!';

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password are required.' }, { status: 400 });
    }

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      // Sign JWT token
      const token = signToken({ role: 'admin', username });
      return NextResponse.json({ success: true, token });
    }

    return NextResponse.json({ error: 'Invalid admin credentials.' }, { status: 401 });
  } catch (error) {
    console.error('Admin login API error:', error);
    return NextResponse.json({ error: 'Failed to process admin session.' }, { status: 500 });
  }
}
