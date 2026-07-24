'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Reveal from './Reveal';

export default function Kitchen() {
  const t = useTranslations('kitchen');
  const ta = useTranslations('alt');

  return (
    <section className="section relative overflow-hidden bg-ink">
      <div className="mx-auto grid max-w-editorial items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div className="order-2 md:order-1">
          <Reveal>
            <p className="kicker mb-4">{t('kicker')}</p>
            <h2 className="sec-title mb-6 text-balance">{t('title')}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-4 leading-relaxed text-washi/75">{t('p1')}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="leading-relaxed text-washi/60">{t('p2')}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <blockquote className="mt-8 border-l-2 border-lantern pl-5 font-display text-xl italic text-gold-soft">
              {t('quote')}
            </blockquote>
          </Reveal>
        </div>

        <Reveal className="order-1 md:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold/15">
            <Image
              src="/img/kitchen.jpg"
              alt={ta('kitchen')}
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 cine-overlay-soft" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
