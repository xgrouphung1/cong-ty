import { HERO_MARQUEE } from '@/data/site';

// Infinite horizontal marquee of Japanese/romaji words.
export default function Marquee() {
  const items = [...HERO_MARQUEE, ...HERO_MARQUEE];
  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-black/30 py-4">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap pr-10">
        {items.map((w, i) => (
          <span key={i} className="font-display text-lg tracking-wide2 text-gold/60">
            {w}
            <span className="ml-10 text-lantern/70">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
