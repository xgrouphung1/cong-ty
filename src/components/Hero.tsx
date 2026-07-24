'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { SITE } from '@/data/site';
import Marquee from './Marquee';

export default function Hero() {
  const t = useTranslations('hero');
  const tc = useTranslations('common');
  const ta = useTranslations('alt');
  const ref = useRef<HTMLDivElement>(null);
  const words = t.raw('words') as string[];
  const [idx, setIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <section id="top">
      <div ref={ref} className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        {/* Parallax background photo */}
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <Image
            src="/img/hero.jpg"
            alt={ta('hero')}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 cine-overlay" />
        <div className="absolute inset-0 warm-glow" />

        {/* Content */}
        <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <p className="kicker mb-6">{t('location')}</p>

          <h1 className="font-display text-[clamp(3rem,11vw,7rem)] font-extrabold leading-[0.95] tracking-tight drop-shadow-[0_6px_40px_rgba(179,37,43,0.45)]">
            豚足のかどや
          </h1>

          <div className="mt-6 flex h-8 items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={idx}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-lg tracking-wide2 text-gold-soft md:text-xl"
              >
                {words[idx]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-base text-washi/85 md:text-lg">
            {t('tagline')}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <span aria-hidden>📍</span> {tc('directions')}
            </a>
            <a href="#menu" className="btn btn-ghost">
              <span aria-hidden>🍲</span> {tc('viewMenu')}
            </a>
          </div>

          <p className="mt-8 text-xs tracking-wide2 text-muted">{t('since')}</p>
        </motion.div>

        {/* Scroll hint */}
        <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-[0.65rem] tracking-romaji text-muted"
          >
            {tc('scroll')}
            <span className="h-8 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </motion.div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
