'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { SITE } from '@/data/site';
import LanguageSwitcher from './LanguageSwitcher';
import AccountMenu from './AccountMenu';
import OpenStatus from './OpenStatus';

export default function Nav() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#story', label: t('story') },
    { href: '#signature', label: t('signature') },
    { href: '#menu', label: t('menu') },
    { href: '#gallery', label: t('gallery') },
    { href: '#visit', label: t('visit') },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold/15 bg-charcoal/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-editorial items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-lantern font-display text-lg text-charcoal shadow-[0_0_0_2px_rgba(217,154,43,0.35)]">
            豚
          </span>
          <span className="hidden font-display text-base font-bold tracking-wide2 sm:block">
            かどや
          </span>
          <OpenStatus className="ml-1 hidden text-[0.7rem] text-muted md:inline-flex" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-washi/75 transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-lantern px-4 py-1.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5 sm:inline-block"
          >
            {t('orderNow')}
          </a>
          <LanguageSwitcher />
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}
