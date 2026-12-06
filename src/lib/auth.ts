import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';
import { getSecret } from 'astro:env/server';
import { Ratelimit } from '@upstash/ratelimit';
import { redis } from './redis';

const COOKIE = 'cb_admin';
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secrets() {
  const username = getSecret('ADMIN_USERNAME');
  const password = getSecret('ADMIN_PASSWORD');
  const sessionSecret = getSecret('SESSION_SECRET');
  if (!username || !password || !sessionSecret) return null;
  return { username, password, sessionSecret };
}

const normaliseUsername = (s: string) => s.trim().toLowerCase();

export const isAdminConfigured = () => secrets() !== null;

const sha256 = (s: string) => createHash('sha256').update(s).digest();
const sign = (payload: string, key: string) => createHmac('sha256', key).update(payload).digest('base64url');

export function checkCredentials(username: string, password: string): boolean {
  const s = secrets();
  if (!s) return false;
  // Hash both sides so comparisons are constant-time regardless of length,
  // and always check both so timing doesn't reveal which one was wrong
  const userOk = timingSafeEqual(sha256(normaliseUsername(username)), sha256(normaliseUsername(s.username)));
  const passOk = timingSafeEqual(sha256(password), sha256(s.password));
  return userOk && passOk;
}

export function startSession(cookies: AstroCookies) {
  const s = secrets()!;
  const expires = String(Date.now() + MAX_AGE * 1000);
  cookies.set(COOKIE, `${expires}.${sign(expires, s.sessionSecret)}`, {
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: 'strict',
    path: '/admin',
    maxAge: MAX_AGE,
  });
}

export function endSession(cookies: AstroCookies) {
  cookies.delete(COOKIE, { path: '/admin' });
}

export function isLoggedIn(cookies: AstroCookies): boolean {
  const s = secrets();
  const value = cookies.get(COOKIE)?.value;
  if (!s || !value) return false;
  const [expires, sig] = value.split('.');
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  const expected = Buffer.from(sign(expires, s.sessionSecret));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

let limiter: Ratelimit | null = null;
/** 5 login attempts per 15 minutes per IP address */
export async function allowLoginAttempt(ip: string): Promise<boolean> {
  limiter ??= new Ratelimit({
    redis: redis(),
    limiter: Ratelimit.slidingWindow(5, '15 m'),
    prefix: 'car-bar:login',
  });
  const { success } = await limiter.limit(ip);
  return success;
}
