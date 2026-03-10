import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'blog-posts.json');

// In-memory fallback for serverless (Vercel) where filesystem is read-only
let inMemoryPosts: Record<string, unknown>[] | null = null;

function readPosts(): Record<string, unknown>[] {
  // If we have in-memory posts (from a write), use those
  if (inMemoryPosts !== null) return inMemoryPosts;

  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writePosts(posts: Record<string, unknown>[]) {
  // Store in memory always
  inMemoryPosts = posts;

  // Try filesystem write (works locally, fails silently on Vercel)
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
  } catch {
    // Filesystem is read-only (Vercel), data persists in memory for this invocation
  }
}

export async function GET() {
  const posts = readPosts();
  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  try {
    const post = await request.json();
    const posts = readPosts();

    if (posts.find((p) => p.slug === post.slug)) {
      return NextResponse.json({ error: 'Post with this slug already exists' }, { status: 409 });
    }

    posts.unshift(post);
    writePosts(posts);
    return NextResponse.json(post, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
