import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'contact-submissions.json');

let inMemorySubmissions: Record<string, unknown>[] | null = null;

function readSubmissions(): Record<string, unknown>[] {
  if (inMemorySubmissions !== null) return inMemorySubmissions;
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeSubmissions(subs: Record<string, unknown>[]) {
  inMemorySubmissions = subs;
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(subs, null, 2));
  } catch {
    // Read-only on Vercel
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const submissions = readSubmissions();
    submissions.push({
      name,
      email,
      phone: phone || '',
      service: service || '',
      message,
      submittedAt: new Date().toISOString(),
    });

    writeSubmissions(submissions);
    return NextResponse.json({ message: 'Message sent successfully' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
