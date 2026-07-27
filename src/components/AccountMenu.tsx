'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

// Account dropdown on the public site — quick doorway to the /admin panel.
export default function AccountMenu() {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        title={t('account')}
        className="flex items-center gap-1 rounded-full border border-gold/25 bg-black/30 px-3 py-1.5 text-xs font-bold text-washi transition-colors hover:border-gold/50"
      >
        <span aria-hidden>👤</span>
        <span className="text-gold">▾</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <ul
            role="menu"
            className="absolute right-0 z-20 mt-2 min-w-[10rem] overflow-hidden rounded-xl border border-gold/20 bg-charcoal/95 shadow-2xl backdrop-blur"
          >
            <li className="border-b border-gold/10 px-4 py-2 text-[0.65rem] uppercase tracking-wide2 text-muted">
              {t('account')}
            </li>
            <li>
              <a
                href="/admin"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block w-full px-4 py-2.5 text-left text-sm text-washi/80 transition-colors hover:bg-lantern/20 hover:text-gold"
              >
                🔐 {t('admin')}
              </a>
            </li>
          </ul>
        </>
      )}
    </div>
  );
}
