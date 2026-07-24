'use client';

import { useTranslations } from 'next-intl';
import { SITE } from '@/data/site';

export default function Footer() {
  const t = useTranslations('footer');

  const socials = [
    { href: SITE.mapsUrl, icon: '📍', label: 'Google Maps' },
    { href: SITE.hotpepper, icon: '🍽️', label: 'Hotpepper' },
    { href: SITE.wolt, icon: '🛵', label: 'Wolt' },
    { href: SITE.instagram, icon: '📷', label: 'Instagram' },
  ];

  return (
    <footer className="border-t border-gold/15 bg-[#100c0a] px-5 py-14 text-center md:px-8">
      <div className="mx-auto max-w-editorial">
        <div className="mb-4 flex items-center justify-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-lantern font-display text-lg text-charcoal">
            豚
          </span>
          <span className="font-display text-xl font-bold">豚足のかどや</span>
        </div>

        <p className="mx-auto mb-6 max-w-md text-sm text-washi/60">{t('tagline')}</p>

        <div className="mb-6 flex justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid h-11 w-11 place-items-center rounded-full border border-gold/20 text-lg transition-all hover:-translate-y-0.5 hover:border-lantern hover:bg-lantern/20"
            >
              {s.icon}
            </a>
          ))}
        </div>

        <p className="mb-6 text-xs text-muted">
          <span className="text-gold">{t('hoursLabel')}:</span> {t('hours')}
        </p>

        <div className="mx-auto max-w-2xl border-t border-gold/10 pt-6">
          <p className="text-[0.72rem] leading-relaxed text-muted/70">{t('disclaimer')}</p>
          <p className="mt-3 text-[0.72rem] text-muted/60">
            © 1950–2026 かどや · {t('rights')} · {t('madeWith')}
          </p>
        </div>
      </div>
    </footer>
  );
}
