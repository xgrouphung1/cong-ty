'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { galleryImages } from '@/data/gallery';
import Reveal from './Reveal';

export default function Gallery() {
  const t = useTranslations('gallery');

  return (
    <section id="gallery" className="section bg-charcoal">
      <div className="mx-auto max-w-editorial">
        <Reveal className="mb-10 text-center">
          <p className="kicker mb-4">{t('kicker')}</p>
          <h2 className="sec-title">{t('title')}</h2>
        </Reveal>

        <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {galleryImages.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.08}>
              <figure
                className={`group relative overflow-hidden rounded-2xl border border-gold/10 ${
                  g.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              >
                <Image
                  src={g.src}
                  alt={t(`items.${g.id}`)}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent opacity-60 transition-opacity group-hover:opacity-30" />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
