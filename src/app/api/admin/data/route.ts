import { NextResponse } from 'next/server';
import { isAuthed } from '@/lib/auth';
import { readAllContent } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isAuthed()) {
    return NextResponse.json({ ok: false, error: 'Chưa đăng nhập.' }, { status: 401 });
  }
  try {
    const data = await readAllContent();
    return NextResponse.json({ ok: true, data });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
