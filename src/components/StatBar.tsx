'use client';

import { useTranslations } from 'next-intl';
import CountUp from './CountUp';

export default function StatBar() {
  const t = useTranslations('stats');

  const cells = [
    { value: <CountUp to={75} />, label: t('yearsLabel') },
    { value: '4.5★', label: t('ratingLabel') },
    { value: <CountUp to={200} prefix="~" suffix="+" />, label: t('servedLabel') },
    { value: <CountUp to={60} />, label: t('seatsLabel') },
  ];

  return (
    <section className="border-b border-gold/10 bg-ink">
      <div className="mx-auto grid max-w-editorial grid-cols-2 gap-px bg-gold/10 md:grid-cols-4">
        {cells.map((c, i) => (
          <div key={i} className="bg-ink px-6 py-10 text-center">
            <div className="font-display text-4xl font-extrabold text-gold-soft md:text-5xl">
              {c.value}
            </div>
            <div className="mt-2 text-xs uppercase tracking-wide2 text-muted">{c.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
