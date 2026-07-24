'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { SITE } from '@/data/site';

// Mobile-only bottom action bar, revealed after scrolling past the hero.
export default function StickyCta() {
  const tc = useTranslations('common');
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 flex gap-2.5 border-t border-gold/15 bg-charcoal/95 p-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a href={SITE.telHref} className="btn btn-ghost flex-1 py-3 text-sm">
        📞 {tc('call')}
      </a>
      <a
        href={SITE.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary flex-1 py-3 text-sm"
      >
        📍 {tc('directions')}
      </a>
    </div>
  );
}
