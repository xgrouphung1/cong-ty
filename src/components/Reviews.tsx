'use client';

import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { reviews } from '@/data/reviews';
import Reveal from './Reveal';

export default function Reviews() {
  const t = useTranslations('reviews');
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    scroller.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="section overflow-hidden bg-charcoal">
      <div className="mx-auto max-w-editorial">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker mb-4">{t('kicker')}</p>
            <h2 className="sec-title">{t('title')}</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Previous"
              className="grid h-11 w-11 place-items-center rounded-full border border-gold/25 text-washi transition-colors hover:border-gold hover:text-gold"
            >
              ←
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Next"
              className="grid h-11 w-11 place-items-center rounded-full border border-gold/25 text-washi transition-colors hover:border-gold hover:text-gold"
            >
              →
            </button>
          </div>
        </Reveal>

        <div
          ref={scroller}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((r) => (
            <article
              key={r.id}
              className="card w-[300px] flex-none snap-start p-6 md:w-[340px]"
            >
              <div className="mb-3 text-gold-soft tracking-wide2">
                {'★'.repeat(r.stars)}
                <span className="text-muted">{'★'.repeat(5 - r.stars)}</span>
              </div>
              <p className="font-display text-[1.05rem] italic leading-relaxed text-washi/90">
                “{t(`items.${r.id}.body`)}”
              </p>
              <div className="mt-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-lantern/20 font-display text-sm font-bold text-gold-soft">
                  {r.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold">{t(`items.${r.id}.name`)}</div>
                  <div className="text-xs text-muted">{r.source}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
