'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Reveal from './Reveal';

interface QA {
  q: string;
  a: string;
}

export default function Faq() {
  const t = useTranslations('faq');
  const items = t.raw('items') as QA[];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section bg-ink">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-10 text-center">
          <p className="kicker mb-4">{t('kicker')}</p>
          <h2 className="sec-title">{t('title')}</h2>
        </Reveal>

        <div className="divide-y divide-gold/10 border-y border-gold/10">
          {items.map((qa, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-lg font-semibold">{qa.q}</span>
                  <span
                    className={`grid h-7 w-7 flex-none place-items-center rounded-full border border-gold/30 text-gold transition-transform duration-300 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-10 leading-relaxed text-washi/65">{qa.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
