'use client';

import { useState } from 'react';

export default function LoginForm() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (json.ok) {
        window.location.reload();
      } else {
        setError(json.error || 'Đăng nhập thất bại.');
      }
    } catch {
      setError('Không kết nối được máy chủ.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-neutral-900 px-5">
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid md:grid-cols-2">
        {/* Brand panel */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-red-700 to-red-900 p-9 text-white md:flex">
          <div>
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15 text-2xl">🍜</span>
            <h2 className="mt-6 font-serif text-3xl font-bold leading-snug">
              豚足のかどや
              <br />
              <span className="text-lg font-normal text-red-100">Tonsoku no Kadoya</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-red-100/90">
              Hệ thống quản trị nội dung website — thực đơn, hình ảnh, đánh giá và thông tin quán, đầy đủ 3 ngôn ngữ.
            </p>
          </div>
          <p className="text-xs text-red-200/70">Namba · Osaka · từ 1950</p>
        </div>

        {/* Form panel */}
        <form onSubmit={submit} className="p-8 md:p-10">
          <div className="mb-8">
            <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-red-50 text-xl md:hidden">🍜</span>
            <h1 className="text-xl font-bold text-neutral-900">Đăng nhập quản trị</h1>
            <p className="mt-1 text-sm text-neutral-500">Nhập mật khẩu để sửa nội dung website.</p>
          </div>

          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-neutral-500">Mật khẩu</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            placeholder="••••••••"
            className="mb-4 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-red-700 focus:ring-2 focus:ring-red-700/10"
          />

          {error && <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading || !password}
            className="w-full rounded-lg bg-red-700 py-2.5 font-semibold text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? 'Đang kiểm tra…' : 'Đăng nhập →'}
          </button>

          <p className="mt-6 text-xs leading-relaxed text-neutral-400">
            Quên mật khẩu? Mở file <code className="rounded bg-neutral-100 px-1 py-0.5">.env.local</code> trong thư mục dự án — dòng{' '}
            <code className="rounded bg-neutral-100 px-1 py-0.5">ADMIN_PASSWORD</code>.
          </p>
        </form>
      </div>
    </div>
  );
}
