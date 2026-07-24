'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Reveal from './Reveal';

export default function Story() {
  const t = useTranslations('story');
  const ta = useTranslations('alt');

  return (
    <section id="story" className="section relative overflow-hidden bg-charcoal">
      <div className="mx-auto grid max-w-editorial items-center gap-12 md:grid-cols-[0.95fr_1.05fr]">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold/15">
            <Image
              src="/img/story.jpg"
              alt={ta('story')}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 cine-overlay-soft" />
            <div className="absolute bottom-5 left-5 rounded-lg border-2 border-gold bg-black/40 px-3.5 py-1.5 font-display text-sm font-bold tracking-wide2 text-gold backdrop-blur">
              {t('eraStamp')}
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="kicker mb-4">{t('kicker')}</p>
            <h2 className="sec-title mb-6 text-balance">{t('title')}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead mb-5">{t('lead')}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mb-4 leading-relaxed text-washi/70">{t('p1')}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="leading-relaxed text-washi/70">{t('p2')}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
