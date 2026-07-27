import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import { isAuthed } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const ALLOWED = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif'];

// Turn an arbitrary filename into a safe slug (keep the extension).
function safeName(original: string): string {
  const ext = path.extname(original).toLowerCase();
  const base = path
    .basename(original, path.extname(original))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'image';
  return `${base}${ext}`;
}

export async function POST(req: Request) {
  if (!isAuthed()) {
    return NextResponse.json({ ok: false, error: 'Chưa đăng nhập.' }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'Không đọc được file tải lên.' }, { status: 400 });
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: 'Thiếu file ảnh.' }, { status: 400 });
  }

  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED.includes(ext)) {
    return NextResponse.json(
      { ok: false, error: `Định dạng không hỗ trợ (${ext}). Chỉ nhận: ${ALLOWED.join(', ')}` },
      { status: 400 }
    );
  }

  const dir = path.join(process.cwd(), 'public', 'img');
  let name = safeName(file.name);

  try {
    await fs.mkdir(dir, { recursive: true });
    // Avoid overwriting an existing file — append -1, -2, … if needed.
    const stem = path.basename(name, path.extname(name));
    let candidate = name;
    let n = 1;
    // eslint-disable-next-line no-constant-condition
    while (true) {
      try {
        await fs.access(path.join(dir, candidate));
        candidate = `${stem}-${n++}${ext}`;
      } catch {
        break;
      }
    }
    name = candidate;

    const bytes = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(dir, name), bytes);
  } catch (e: any) {
    const readOnly = e?.code === 'EROFS' || e?.code === 'EACCES';
    return NextResponse.json(
      {
        ok: false,
        error: readOnly
          ? 'Không lưu được ảnh (hệ thống chỉ đọc). Hãy tải ảnh khi chạy trên máy của bạn (npm run dev).'
          : String(e),
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, src: `/img/${name}` });
}
