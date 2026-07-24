// Central place for external links & constants (no translatable text here).
export const SITE = {
  mapsUrl: 'https://maps.app.goo.gl/NXyjubAr9ewuoEe27',
  // Google Maps embed for the Visit section (query = 豚足のかどや 難波 大阪)
  mapEmbed:
    'https://www.google.com/maps?q=%E8%B1%9A%E8%B6%B3%E3%81%AE%E3%81%8B%E3%81%A9%E3%82%84%20%E9%9B%A3%E6%B3%A2%20%E5%A4%A7%E9%98%AA&output=embed',
  wolt: 'https://wolt.com/ja/jpn/osaka/restaurant/tonsoku-no-kadoya',
  hotpepper: 'https://www.hotpepper.jp/strJ000454592/',
  instagram: '#',
  // NOTE: placeholder phone number — replace with the real one before going live.
  tel: '+81-6-0000-0000',
  telHref: 'tel:+81600000000',
  geo: { lat: 34.6653026, lng: 135.4985243 },
} as const;

export const HERO_MARQUEE = [
  '豚足',
  'TONSOKU',
  'ホルモン',
  'HORUMON',
  '難波',
  'NAMBA',
  '昭和25年',
  'OSAKA',
];
