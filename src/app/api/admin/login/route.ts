import { NextResponse } from 'next/server';
import { AUTH_COOKIE, checkPassword, createToken, isAdminEnabled } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const DISABLED_MSG =
  'Trang quản trị không hoạt động ở đây. Chỉ dùng được trên máy đã cấu hình ADMIN_PASSWORD trong .env.local.';

export async function POST(req: Request) {
  if (!isAdminEnabled()) {
    return NextResponse.json({ ok: false, error: DISABLED_MSG }, { status: 503 });
  }

  let password: unknown;
  try {
    ({ password } = await req.json());
  } catch {
    return NextResponse.json({ ok: false, error: 'Yêu cầu không hợp lệ.' }, { status: 400 });
  }

  if (!checkPassword(password)) {
    return NextResponse.json({ ok: false, error: 'Mật khẩu không đúng.' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(AUTH_COOKIE, createToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
  return res;
}
