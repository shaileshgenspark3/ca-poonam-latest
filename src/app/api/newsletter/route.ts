import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'newsletter-subscribers.json');

let inMemorySubscribers: Record<string, unknown>[] | null = null;

function readSubscribers(): Record<string, unknown>[] {
  if (inMemorySubscribers !== null) return inMemorySubscribers;
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeSubscribers(subs: Record<string, unknown>[]) {
  inMemorySubscribers = subs;
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(subs, null, 2));
  } catch {
    // Read-only on Vercel
  }
}

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const subscribers = readSubscribers();

    if (subscribers.find((s: Record<string, unknown>) => s.email === email)) {
      return NextResponse.json({ message: 'Already subscribed' }, { status: 200 });
    }

    subscribers.push({
      email,
      subscribedAt: new Date().toISOString(),
    });

    writeSubscribers(subscribers);
    return NextResponse.json({ message: 'Subscribed successfully' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
