'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { featuredItems, menuCategories, menuItems } from '@/data/menu';
import Reveal from './Reveal';

export default function MenuSection() {
  const t = useTranslations('menu');

  const priceLabel = (price: number, free?: boolean) => (free ? t('free') : `¥${price}`);

  return (
    <section id="menu" className="section bg-charcoal">
      <div className="mx-auto max-w-editorial">
        <Reveal className="text-center">
          <p className="kicker mb-4">{t('kicker')}</p>
          <h2 className="sec-title mb-4">{t('title')}</h2>
          <p className="mx-auto max-w-xl text-washi/70">{t('sub')}</p>
        </Reveal>

        {/* Suggestions — only items with a real matching photo */}
        <Reveal>
          <h3 className="mb-6 mt-14 text-center font-display text-xl text-gold-soft">{t('suggestions')}</h3>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((m) => (
            <Reveal key={m.id}>
              <article className="card group h-full overflow-hidden">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={m.image as string}
                    alt={t(`items.${m.id}.name`)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 cine-overlay-soft" />
                  {m.bestseller && (
                    <span className="absolute left-3 top-3 rounded-full bg-lantern px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide2 text-white">
                      {t('best')}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-lg font-bold">{t(`items.${m.id}.name`)}</h4>
                    <span className={`whitespace-nowrap font-display font-bold ${m.free ? 'text-emerald-400' : 'text-gold-soft'}`}>
                      {priceLabel(m.price, m.free)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-washi/60">{t(`items.${m.id}.desc`)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Full price list — every item, grouped by category (like the shop's board) */}
        <Reveal>
          <h3 className="mb-8 mt-20 text-center font-display text-xl text-gold-soft">{t('fullMenu')}</h3>
        </Reveal>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {menuCategories.map((cat) => (
            <Reveal key={cat}>
              <div>
                <h4 className="mb-4 flex items-baseline gap-3 border-b border-gold/20 pb-2 font-display text-lg font-bold text-gold">
                  {t(`categories.${cat}`)}
                </h4>
                <ul className="space-y-2.5">
                  {menuItems
                    .filter((m) => m.category === cat)
                    .map((m) => (
                      <li key={m.id} className="flex items-baseline gap-2">
                        <span className="text-washi/85">{t(`items.${m.id}.name`)}</span>
                        <span className="mb-1 flex-1 border-b border-dotted border-gold/20" />
                        <span className={`whitespace-nowrap font-display font-bold ${m.free ? 'text-emerald-400' : 'text-gold-soft'}`}>
                          {priceLabel(m.price, m.free)}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-xs italic text-muted">{t('note')}</p>
      </div>
    </section>
  );
}
