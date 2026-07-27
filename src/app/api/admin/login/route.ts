import { NextResponse } from 'next/server';
import { AUTH_COOKIE, createToken, getAdminPassword } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let password = '';
  try {
    ({ password } = await req.json());
  } catch {
    return NextResponse.json({ ok: false, error: 'Yêu cầu không hợp lệ.' }, { status: 400 });
  }

  if (password !== getAdminPassword()) {
    return NextResponse.json({ ok: false, error: 'Mật khẩu không đúng.' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(AUTH_COOKIE, createToken(), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
  return res;
}
