/**
 * KV Store Adapter
 *
 * On Vercel (production): uses @vercel/kv (Redis) — persistent, survives deployments.
 * Locally (dev): falls back to JSON files so local dev needs no extra setup.
 */
import fs from 'fs/promises';
import path from 'path';

const IS_VERCEL = !!process.env.KV_REST_API_URL;

// ─── Vercel KV (production) ───────────────────────────────────────────────────
async function kvGet<T>(key: string): Promise<T | null> {
  const { kv } = await import('@vercel/kv');
  return kv.get<T>(key);
}

async function kvSet(key: string, value: unknown): Promise<void> {
  const { kv } = await import('@vercel/kv');
  await kv.set(key, value);
}

// ─── Local JSON fallback (development) ───────────────────────────────────────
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
  if (IS_VERCEL) {
    return (await kvGet<T[]>(key)) ?? [];
  }
  return (await jsonGet<T[]>(`${key}.json`)) ?? [];
}

/** Overwrite a stored list. */
export async function listSet<T>(key: string, value: T[]): Promise<void> {
  if (IS_VERCEL) {
    await kvSet(key, value);
  } else {
    await jsonSet(`${key}.json`, value);
  }
}
