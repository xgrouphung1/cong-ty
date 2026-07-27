import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { isAuthed } from '@/lib/auth';
import LoginForm from './LoginForm';
import '../globals.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Quản trị — 豚足のかどや',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  const authed = isAuthed();

  return (
    <html lang="vi">
      <body>
        <div className="min-h-screen bg-neutral-100 text-neutral-900" style={{ fontFamily: "system-ui, 'Segoe UI', sans-serif" }}>
          {authed ? children : <LoginForm />}
        </div>
      </body>
    </html>
  );
}
