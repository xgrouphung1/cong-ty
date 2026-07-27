import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { isAdminEnabled, isAuthed } from '@/lib/auth';
import LoginForm from './LoginForm';
import '../globals.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Quản trị — 豚足のかどや',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  const enabled = isAdminEnabled();
  const authed = enabled && isAuthed();

  return (
    <html lang="vi">
      <body>
        <div className="min-h-screen bg-neutral-100 text-neutral-900" style={{ fontFamily: "system-ui, 'Segoe UI', sans-serif" }}>
          {!enabled ? <AdminDisabled /> : authed ? children : <LoginForm />}
        </div>
      </body>
    </html>
  );
}

// Shown wherever ADMIN_PASSWORD is not configured — e.g. the public Vercel site.
function AdminDisabled() {
  return (
    <div className="grid min-h-screen place-items-center px-5">
      <div className="max-w-md rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
        <div className="mb-3 text-3xl">🔒</div>
        <h1 className="mb-2 text-lg font-bold">Trang quản trị không khả dụng</h1>
        <p className="text-sm leading-relaxed text-neutral-500">
          Nội dung website chỉ được sửa trên máy của chủ quán, sau đó deploy lại. Bản công khai này không có chức năng
          quản trị.
        </p>
        <a href="/vi" className="mt-6 inline-block rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white">
          ← Về trang chủ
        </a>
      </div>
    </div>
  );
}
