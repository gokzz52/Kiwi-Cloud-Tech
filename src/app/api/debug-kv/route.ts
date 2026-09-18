import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const info: Record<string, unknown> = {
    IS_UPSTASH: !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN),
    HAS_URL: !!process.env.UPSTASH_REDIS_REST_URL,
    HAS_TOKEN: !!process.env.UPSTASH_REDIS_REST_TOKEN,
    URL_PREFIX: process.env.UPSTASH_REDIS_REST_URL?.slice(0, 30),
  };

  try {
    const { Redis } = await import('@upstash/redis');
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    });

    // Write a test key
    await redis.set('debug_test', 'ok_' + Date.now());
    // Read it back
    const val = await redis.get('debug_test');
    info.redis_write_read = val;
    info.redis_ok = true;
  } catch (err) {
    info.redis_ok = false;
    info.redis_error = String(err);
  }

  try {
    const { listGet } = await import('@/lib/kvStore');
    const members = await listGet('members');
    info.members_count = members.length;
  } catch (err) {
    info.members_error = String(err);
  }

  return NextResponse.json(info);
}
