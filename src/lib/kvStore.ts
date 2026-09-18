/**
 * KV Store Adapter
 *
 * On Vercel (production): uses @upstash/redis — persistent, survives deployments.
 * Upstash injects UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN automatically
 * when you connect an Upstash for Redis store in the Vercel Storage tab.
 *
 * Locally (dev): falls back to JSON files — no extra setup needed.
 */
import fs from 'fs/promises';
import path from 'path';

const IS_UPSTASH = !!(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);

// ─── Upstash Redis (production) ───────────────────────────────────────────────
async function redisGet<T>(key: string): Promise<T | null> {
  const { Redis } = await import('@upstash/redis');
  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  });
  return redis.get<T>(key);
}

async function redisSet(key: string, value: unknown): Promise<void> {
  const { Redis } = await import('@upstash/redis');
  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  });
  await redis.set(key, value);
}

// ─── Local JSON fallback (development) ────────────────────────────────────────
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');

async function ensureDir() {
  try { await fs.mkdir(DATA_DIR, { recursive: true }); } catch { /* exists */ }
}

async function jsonGet<T>(filename: string): Promise<T | null> {
  await ensureDir();
  try {
    const content = await fs.readFile(path.join(DATA_DIR, filename), 'utf-8');
    return JSON.parse(content) as T;
  } catch {
    return null;
  }
}

async function jsonSet(filename: string, value: unknown): Promise<void> {
  await ensureDir();
  try {
    await fs.writeFile(path.join(DATA_DIR, filename), JSON.stringify(value, null, 2), 'utf-8');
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
  return (await jsonGet<T[]>(`${key}.json`)) ?? [];
}

/** Overwrite a stored list. */
export async function listSet<T>(key: string, value: T[]): Promise<void> {
  if (IS_UPSTASH) {
    await redisSet(key, value);
  } else {
    await jsonSet(`${key}.json`, value);
  }
}
