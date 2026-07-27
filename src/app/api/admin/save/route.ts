import { NextResponse } from 'next/server';
import { isAuthed } from '@/lib/auth';
import { saveContent } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  if (!isAuthed()) {
    return NextResponse.json({ ok: false, error: 'Chưa đăng nhập.' }, { status: 401 });
  }
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' }, { status: 400 });
  }
  try {
    await saveContent(body);
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    const readOnly = e?.code === 'EROFS' || e?.code === 'EACCES';
    return NextResponse.json(
      {
        ok: false,
        error: readOnly
          ? 'Không ghi được file (hệ thống chỉ đọc). Hãy sửa nội dung khi chạy trên máy của bạn (npm run dev), rồi deploy lại.'
          : String(e),
      },
      { status: 500 }
    );
  }
}
