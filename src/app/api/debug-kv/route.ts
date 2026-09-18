import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

  const info: Record<string, unknown> = {
    HAS_UPSTASH_URL: !!process.env.UPSTASH_REDIS_REST_URL,
    HAS_UPSTASH_TOKEN: !!process.env.UPSTASH_REDIS_REST_TOKEN,
    HAS_KV_URL: !!process.env.KV_REST_API_URL,
    HAS_KV_TOKEN: !!process.env.KV_REST_API_TOKEN,
    RESOLVED_URL_PREFIX: redisUrl.slice(0, 35) || 'MISSING',
    IS_UPSTASH: !!(redisUrl && redisToken),
  };

  if (!redisUrl || !redisToken) {
    info.redis_ok = false;
    info.redis_error = 'Missing Redis URL or TOKEN env vars';
    return NextResponse.json(info);
  }

  try {
    const { Redis } = await import('@upstash/redis');
    const redis = new Redis({ url: redisUrl, token: redisToken });
    await redis.set('debug_test', 'ok_' + Date.now());
    const val = await redis.get('debug_test');
    info.redis_ok = true;
    info.redis_write_read = val;

    const { listGet } = await import('@/lib/kvStore');
    const members = await listGet('members');
    info.members_count = members.length;
  } catch (err) {
    info.redis_ok = false;
    info.redis_error = String(err);
  }

  return NextResponse.json(info);
}
