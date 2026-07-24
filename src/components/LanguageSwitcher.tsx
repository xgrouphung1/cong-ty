'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

const LABELS: Record<string, string> = { vi: 'VI', en: 'EN', ja: '日本語' };

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const switchTo = (l: string) => {
    router.replace(pathname, { locale: l });
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-1 rounded-full border border-gold/25 bg-black/30 px-3 py-1.5 text-xs font-bold text-washi transition-colors hover:border-gold/50"
      >
        {LABELS[locale]}
        <span className="text-gold">▾</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <ul
            role="listbox"
            className="absolute right-0 z-20 mt-2 min-w-[7rem] overflow-hidden rounded-xl border border-gold/20 bg-charcoal/95 shadow-2xl backdrop-blur"
          >
            {routing.locales.map((l) => (
              <li key={l}>
                <button
                  onClick={() => switchTo(l)}
                  className={`block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-lantern/20 ${
                    l === locale ? 'text-gold' : 'text-washi/80'
                  }`}
                >
                  {LABELS[l]}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
