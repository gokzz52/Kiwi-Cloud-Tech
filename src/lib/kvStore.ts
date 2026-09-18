/**
 * KV Store Adapter
 *
 * On Vercel (production): uses @upstash/redis — persistent, survives deployments.
 * Upstash injects UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN automatically
 * when you connect an Upstash for Redis store in the Vercel Storage tab.
 *
 * Locally (dev): falls back to JSON files — no extra setup needed.
 */

const IS_UPSTASH = !!(
  (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL) &&
  (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN)
);

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

// ─── Upstash Redis (production) ───────────────────────────────────────────────
async function redisGet<T>(key: string): Promise<T | null> {
  const { Redis } = await import('@upstash/redis');
  const redis = new Redis({ url: REDIS_URL, token: REDIS_TOKEN });
  return redis.get<T>(key);
}

async function redisSet(key: string, value: unknown): Promise<void> {
  const { Redis } = await import('@upstash/redis');
  const redis = new Redis({ url: REDIS_URL, token: REDIS_TOKEN });
  await redis.set(key, value);
}

// ─── Local JSON fallback (development only) ───────────────────────────────────
// Wrapped in a function so Next.js build tracing doesn't follow `fs` imports
// into production bundles when Upstash env vars are present.
async function localGet<T>(key: string): Promise<T | null> {
  const fs = (await import('fs/promises')).default;
  const path = (await import('path')).default;
  const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const content = await fs.readFile(path.join(DATA_DIR, `${key}.json`), 'utf-8');
    return JSON.parse(content) as T;
  } catch {
    return null;
  }
}

async function localSet(key: string, value: unknown): Promise<void> {
  const fs = (await import('fs/promises')).default;
  const path = (await import('path')).default;
  const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(
      path.join(DATA_DIR, `${key}.json`),
      JSON.stringify(value, null, 2),
      'utf-8'
    );
  } catch (err) {
    console.warn('[kvStore] Could not write JSON file:', err);
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

/** Read a stored list. Returns [] if not found. */
export async function listGet<T>(key: string): Promise<T[]> {
  if (IS_UPSTASH) {
    return (await redisGet<T[]>(key)) ?? [];
  }
  return (await localGet<T[]>(key)) ?? [];
}

/** Overwrite a stored list. */
export async function listSet<T>(key: string, value: T[]): Promise<void> {
  if (IS_UPSTASH) {
    await redisSet(key, value);
  } else {
    await localSet(key, value);
  }
}
