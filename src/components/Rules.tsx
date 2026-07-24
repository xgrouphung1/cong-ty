'use client';

import { useTranslations } from 'next-intl';
import Reveal from './Reveal';

export default function Rules() {
  const t = useTranslations('rules');
  const items = t.raw('items') as string[];

  return (
    <section className="section bg-ink">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="relative rounded-2xl border-2 border-gold/30 bg-gradient-to-b from-[#2a1c12] to-[#1a120c] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.5)] md:p-12">
            {/* nail dots */}
            <span className="absolute left-4 top-4 h-2 w-2 rounded-full bg-gold/40" />
            <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-gold/40" />
            <span className="absolute bottom-4 left-4 h-2 w-2 rounded-full bg-gold/40" />
            <span className="absolute bottom-4 right-4 h-2 w-2 rounded-full bg-gold/40" />

            <p className="kicker mb-3 text-center">{t('kicker')}</p>
            <h2 className="mb-8 text-center font-display text-2xl font-extrabold text-gold-soft md:text-3xl">
              {t('title')}
            </h2>

            <ul className="space-y-4">
              {items.map((r, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full border border-lantern/60 font-display text-sm font-bold text-lantern">
                    {i + 1}
                  </span>
                  <span className="text-washi/85">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
