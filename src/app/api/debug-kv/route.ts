import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

  const info: Record<string, unknown> = {
    HAS_KV_URL: !!process.env.KV_REST_API_URL,
    HAS_KV_TOKEN: !!process.env.KV_REST_API_TOKEN,
    IS_UPSTASH: !!(redisUrl && redisToken),
  };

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

// DELETE /api/debug-kv — wipes all members and OTPs from Redis
export async function DELETE() {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

  try {
    const { Redis } = await import('@upstash/redis');
    const redis = new Redis({ url: redisUrl, token: redisToken });
    await redis.del('members');
    await redis.del('password_reset_otps');
    await redis.del('inquiries');
    await redis.del('subscribers');
    return NextResponse.json({ success: true, message: 'All data cleared from Redis.' });
  } catch (err) {
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
