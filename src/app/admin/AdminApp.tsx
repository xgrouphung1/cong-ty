'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { LOCALES, LOCALE_LABEL, type Data, type Locale } from './lib';
import { ToastStack, type Toast } from './ui';
import Dashboard from './sections/Dashboard';
import MenuSection from './sections/MenuSection';
import TextsSection from './sections/TextsSection';
import GallerySection from './sections/GallerySection';
import ReviewsSection from './sections/ReviewsSection';
import SiteSection from './sections/SiteSection';

const SECTIONS = [
  { key: 'dashboard', icon: '🏠', label: 'Tổng quan', component: Dashboard },
  { key: 'menu', icon: '🍽️', label: 'Thực đơn', component: MenuSection },
  { key: 'texts', icon: '📝', label: 'Nội dung chữ', component: TextsSection },
  { key: 'gallery', icon: '🖼️', label: 'Hình ảnh', component: GallerySection },
  { key: 'reviews', icon: '⭐', label: 'Đánh giá', component: ReviewsSection },
  { key: 'site', icon: '📍', label: 'Thông tin quán', component: SiteSection },
];

export default function AdminApp() {
  const [data, setData] = useState<Data | null>(null);
  const [loadError, setLoadError] = useState('');
  const [section, setSection] = useState('dashboard');
  const [lang, setLang] = useState<Locale>('vi');
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  // ---- data loading ---------------------------------------------------------
  useEffect(() => {
    fetch('/api/admin/data')
      .then((r) => r.json())
      .then((j) => (j.ok ? setData(j.data) : setLoadError(j.error || 'Không tải được dữ liệu.')))
      .catch(() => setLoadError('Không kết nối được máy chủ.'));
  }, []);

  function toast(kind: Toast['kind'], text: string) {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, kind, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }

  // Clone-mutate-set: sections receive this to edit the draft.
  const update = useCallback((mutate: (d: Data) => void) => {
    setData((prev) => {
      if (!prev) return prev;
      const next: Data = structuredClone(prev);
      mutate(next);
      return next;
    });
    setDirty(true);
  }, []);

  // ---- save -----------------------------------------------------------------
  const save = useCallback(async () => {
    if (!data) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.ok) {
        setDirty(false);
        toast('ok', '✓ Đã lưu! Tải lại website để xem thay đổi.');
      } else {
        toast('err', json.error || 'Lưu thất bại.');
      }
    } catch {
      toast('err', 'Không kết nối được máy chủ.');
    } finally {
      setSaving(false);
    }
  }, [data]);

  // Ctrl+S saves.
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (dirty && !saving) save();
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [dirty, saving, save]);

  // Warn when leaving with unsaved changes.
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  async function logout() {
    if (dirty && !confirm('Bạn có thay đổi CHƯA LƯU. Vẫn đăng xuất?')) return;
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.reload();
  }

  const active = SECTIONS.find((s) => s.key === section) || SECTIONS[0];
  const ActiveComponent = active.component;

  // ---- render -----------------------------------------------------------------
  if (loadError) {
    return (
      <div className="grid min-h-screen place-items-center p-6">
        <div className="max-w-md rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">{loadError}</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* ---- Sidebar ---- */}
      {/* Mobile backdrop */}
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col bg-neutral-900 text-neutral-300 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-red-700 text-lg">🍜</span>
          <div>
            <div className="text-sm font-bold text-white">豚足のかどや</div>
            <div className="text-[11px] text-neutral-400">Quản trị nội dung</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => {
                setSection(s.key);
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                section === s.key ? 'bg-red-700 text-white' : 'hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="text-base">{s.icon}</span>
              {s.label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 p-4 text-[11px] leading-relaxed text-neutral-500">
          Sửa xong → <b className="text-neutral-300">Lưu</b> → chạy{' '}
          <code className="rounded bg-white/10 px-1 py-0.5 text-neutral-300">vercel --prod</code> để đưa lên mạng.
        </div>
      </aside>

      {/* ---- Main column ---- */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/95 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-2.5 lg:px-6">
            <button
              className="grid h-9 w-9 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100 lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Mở menu"
            >
              ☰
            </button>
            <h1 className="hidden text-sm font-semibold text-neutral-500 sm:block">
              {active.icon} {active.label}
            </h1>

            <div className="flex-1" />

            {/* Language segmented control */}
            <div className="flex rounded-lg border border-neutral-200 p-0.5">
              {LOCALES.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  title={`Sửa chữ cho bản ${l.toUpperCase()}`}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    lang === l ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:bg-neutral-100'
                  }`}
                >
                  {LOCALE_LABEL[l]}
                </button>
              ))}
            </div>

            {/* Save */}
            <div className="flex items-center gap-2">
              {dirty && (
                <span className="hidden items-center gap-1.5 text-xs font-medium text-amber-600 md:flex">
                  <span className="h-2 w-2 rounded-full bg-amber-500" /> Chưa lưu
                </span>
              )}
              <button
                onClick={save}
                disabled={saving || !dirty || !data}
                title="Ctrl+S"
                className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {saving ? 'Đang lưu…' : '💾 Lưu'}
              </button>
            </div>

            <a
              href="/vi"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-lg border border-neutral-200 px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-50 md:block"
            >
              Xem web ↗
            </a>
            <button
              onClick={logout}
              title="Đăng xuất"
              className="grid h-9 w-9 place-items-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800"
            >
              ⏻
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 p-4 lg:p-6">
          {!data ? (
            <div className="grid h-64 place-items-center text-neutral-400">Đang tải dữ liệu…</div>
          ) : (
            <ActiveComponent data={data} lang={lang} update={update} go={setSection} />
          )}
        </main>
      </div>

      <ToastStack toasts={toasts} />
    </div>
  );
}
