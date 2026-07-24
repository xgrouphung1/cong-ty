'use client';

import { useTranslations } from 'next-intl';
import { SITE } from '@/data/site';
import Reveal from './Reveal';

export default function Visit() {
  const t = useTranslations('visit');
  const tc = useTranslations('common');

  const rows = [
    { icon: '📍', label: t('addressLabel'), value: t('address') },
    { icon: '🕐', label: t('hoursLabel'), value: t('hours') },
    { icon: '🚇', label: t('accessLabel'), value: t('access') },
    { icon: '🪑', label: t('seatsLabel'), value: t('seats') },
  ];

  return (
    <section id="visit" className="section bg-charcoal">
      <div className="mx-auto max-w-editorial">
        <Reveal className="mb-10 text-center">
          <p className="kicker mb-4">{t('kicker')}</p>
          <h2 className="sec-title">{t('title')}</h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="min-h-[340px] overflow-hidden rounded-2xl border border-gold/15 bg-black">
            <iframe
              src={SITE.mapEmbed}
              title="Google Maps — 豚足のかどや"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full grayscale-[0.2] contrast-[1.05]"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card h-full p-7 md:p-8">
              <h3 className="mb-6 font-display text-xl font-bold">{t('infoTitle')}</h3>
              <dl className="space-y-4">
                {rows.map((r) => (
                  <div key={r.label} className="flex gap-4 border-b border-gold/10 pb-4 last:border-0">
                    <span className="text-xl" aria-hidden>
                      {r.icon}
                    </span>
                    <div>
                      <dt className="text-[0.7rem] uppercase tracking-wide2 text-gold">{r.label}</dt>
                      <dd className="mt-0.5 text-washi/90">{r.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1 text-sm">
                  📍 {tc('directions')}
                </a>
                <a href={SITE.telHref} className="btn btn-ghost flex-1 text-sm">
                  📞 {tc('call')}
                </a>
                <a href={SITE.wolt} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full text-sm">
                  🛵 {tc('orderDelivery')}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
