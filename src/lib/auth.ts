import { createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';

export const AUTH_COOKIE = 'kadoya_admin';

// Password to enter the /admin panel — set ADMIN_PASSWORD in .env.local.
// There is deliberately NO fallback value: this repo is public, so a hardcoded
// default would be a published password. No password configured => panel disabled.
function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? '';
}

// The panel only works where a password has been configured (i.e. the machine
// that owns the content files). Everywhere else it stays locked shut.
export function isAdminEnabled(): boolean {
  return getAdminPassword().length > 0;
}

// Secret used to sign the session cookie. Falls back to the password, which is
// itself secret, so the token still cannot be forged by an outsider.
function getSecret(): string {
  return process.env.ADMIN_SECRET || getAdminPassword();
}

// A signed token derived from the password — cannot be forged without the secret,
// and becomes invalid automatically when the password is changed.
export function createToken(): string {
  return createHmac('sha256', getSecret()).update(getAdminPassword()).digest('hex');
}

export function checkPassword(candidate: unknown): boolean {
  if (!isAdminEnabled() || typeof candidate !== 'string') return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(getAdminPassword());
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function isValidToken(token: string | undefined): boolean {
  if (!isAdminEnabled() || !token) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(createToken());
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

// Read the session cookie and tell whether the current request is authenticated.
export function isAuthed(): boolean {
  return isValidToken(cookies().get(AUTH_COOKIE)?.value);
}
