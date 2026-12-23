import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { buildPortraitMap } from '@/lib/portraitMap';

export const runtime = 'nodejs';

async function loadSource(): Promise<Buffer | null> {
  const candidates = [
    path.join(process.cwd(), 'public', 'Profile.jpeg'),
    path.join(process.cwd(), 'public', 'profile.jpg'),
  ];
  for (const filePath of candidates) {
    try {
      return await readFile(filePath);
    } catch {
      continue;
    }
  }
  return null;
}

export async function GET() {
  const source = await loadSource();
  if (!source) return new Response('Not found', { status: 404 });

  try {
    const map = await buildPortraitMap(source);
    if (!map.data) return new Response('Not found', { status: 404 });
    return Response.json(map, {
      headers: {
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
