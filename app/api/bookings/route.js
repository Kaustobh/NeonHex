import { NextResponse } from 'next/server';
import { getBookings, createBooking, isDateAvailable } from '../../../lib/db';

export async function GET() {
  try {
    const bookings = await getBookings();
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve bookings list' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, date, slots } = body;

    // 1. Inputs validation
    if (!name || !email || !date || !slots) {
      return NextResponse.json({ error: 'All parameters (name, email, date, slots) are required.' }, { status: 400 });
    }

    // Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address syntax.' }, { status: 400 });
    }

    // 2. Double-check slot availability (prevents bypass or race conditions)
    const available = await isDateAvailable(date);
    if (!available) {
      return NextResponse.json({ error: 'Selected date is fully booked. Please select another date.' }, { status: 409 });
    }

    // 3. Create booking
    const newBooking = await createBooking({ name, email, date, slots });

    return NextResponse.json({ success: true, booking: newBooking }, { status: 201 });
  } catch (error) {
    console.error('Booking submission error:', error);
    return NextResponse.json({ error: 'Failed to secure booking. Runes are out of alignment.' }, { status: 500 });
  }
}
