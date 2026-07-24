'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Reveal from './Reveal';

interface Step {
  t: string;
  d: string;
}

// One real photo per stage: boiled trotters (simmer) → chopped pieces (to order) → dipped in the shop's sauce.
const STEP_IMAGES = ['/img/sig1.jpg', '/img/sig2.jpg', '/img/sig3.jpg'];

export default function Signature() {
  const t = useTranslations('signature');
  const steps = t.raw('steps') as Step[];

  return (
    <section id="signature" className="section bg-ink">
      <div className="mx-auto max-w-editorial">
        <Reveal className="text-center">
          <p className="kicker mb-4">{t('kicker')}</p>
          <h2 className="sec-title mb-4 text-balance">{t('title')}</h2>
          <p className="mx-auto max-w-xl text-washi/70">{t('sub')}</p>
        </Reveal>

        {/* Each step = its own photo + number + title + description */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/15 bg-black/25">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={STEP_IMAGES[i] ?? STEP_IMAGES[0]}
                    alt={s.t}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 cine-overlay-soft" />
                  <span className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-black/55 font-display text-xl font-extrabold text-gold-soft backdrop-blur">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex-1 p-6">
                  <h3 className="font-display text-lg font-bold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-washi/65">{s.d}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Free broth highlight */}
        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-5 rounded-3xl bg-gradient-to-br from-lantern-deep to-lantern px-7 py-9 text-center shadow-[0_18px_50px_rgba(125,20,24,0.4)] md:flex-row md:text-left">
            <div className="text-5xl" aria-hidden>
              🍜
            </div>
            <div className="flex-1">
              <div className="mb-1 inline-block rounded-full bg-black/25 px-3 py-1 text-[0.7rem] font-bold tracking-wide2 text-gold-soft">
                {t('giftBadge')}
              </div>
              <h3 className="font-display text-xl font-bold text-white md:text-2xl">{t('giftTitle')}</h3>
              <p className="mt-1.5 text-white/85">{t('giftDesc')}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
