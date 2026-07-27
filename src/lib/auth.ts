import { createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';

export const AUTH_COOKIE = 'kadoya_admin';

// Password to enter the /admin panel. Change it in .env.local (ADMIN_PASSWORD=...).
export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'kadoya-admin';
}

// Secret used to sign the session cookie. Set ADMIN_SECRET in .env.local for a stable value.
function getSecret(): string {
  return process.env.ADMIN_SECRET || 'kadoya-dev-secret-change-me';
}

// A signed token derived from the password — cannot be forged without the secret,
// and becomes invalid automatically when the password is changed.
export function createToken(): string {
  return createHmac('sha256', getSecret()).update(getAdminPassword()).digest('hex');
}

export function isValidToken(token: string | undefined): boolean {
  if (!token) return false;
  const expected = createToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

// Read the session cookie and tell whether the current request is authenticated.
export function isAuthed(): boolean {
  return isValidToken(cookies().get(AUTH_COOKIE)?.value);
}
