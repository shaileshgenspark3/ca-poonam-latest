import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'blog-posts.json');

interface BlogPost {
  slug: string;
  [key: string]: unknown;
}

let inMemoryPosts: BlogPost[] | null = null;

function readPosts(): BlogPost[] {
  if (inMemoryPosts !== null) return inMemoryPosts;
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writePosts(posts: BlogPost[]) {
  inMemoryPosts = posts;
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
  } catch {
    // Read-only filesystem on Vercel
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const posts = readPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json(post);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  try {
    const updates = await request.json();
    const posts = readPosts();
    const index = posts.findIndex((p) => p.slug === slug);
    if (index === -1) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    posts[index] = { ...posts[index], ...updates };
    writePosts(posts);
    return NextResponse.json(posts[index]);
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const posts = readPosts();
  const filtered = posts.filter((p) => p.slug !== slug);
  if (filtered.length === posts.length) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  writePosts(filtered);
  return NextResponse.json({ success: true });
}
