import 'server-only';

/**
 * 极简登录限流：同一来源 5 次失败后锁定 60 秒。
 * 进程内存储，多实例部署时需要在网关层再做一层。
 */
const WINDOW_MS = 60_000;
const MAX_FAILURES = 5;

interface Bucket {
  failures: number;
  firstAt: number;
  lockedUntil: number;
}

const buckets = new Map<string, Bucket>();

export function isLocked(key: string): boolean {
  const bucket = buckets.get(key);
  if (!bucket) return false;
  if (bucket.lockedUntil > Date.now()) return true;
  if (bucket.lockedUntil && bucket.lockedUntil <= Date.now()) buckets.delete(key);
  return false;
}

export function recordFailure(key: string): void {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now - bucket.firstAt > WINDOW_MS) {
    buckets.set(key, { failures: 1, firstAt: now, lockedUntil: 0 });
    return;
  }

  bucket.failures += 1;
  if (bucket.failures >= MAX_FAILURES) {
    bucket.lockedUntil = now + WINDOW_MS;
    bucket.failures = 0;
    bucket.firstAt = now;
  }
}

export function clearFailures(key: string): void {
  buckets.delete(key);
}
