'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

// Live "Open / Closed" badge based on the client's local time vs 11:00–22:00.
export default function OpenStatus({ className = '' }: { className?: string }) {
  const t = useTranslations('status');
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => {
      const now = new Date();
      const h = now.getHours() + now.getMinutes() / 60;
      setOpen(h >= 11 && h < 22);
    };
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, []);

  if (open === null) return null;

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          open ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]' : 'bg-lantern'
        }`}
      />
      {open ? t('open') : t('closed')}
    </span>
  );
}
