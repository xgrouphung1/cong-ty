import siteData from '../../content/site.json';

export interface SiteInfo {
  mapsUrl: string;
  mapEmbed: string;
  wolt: string;
  hotpepper: string;
  instagram: string;
  tel: string;
  telHref: string;
  geo: { lat: number; lng: number };
}

// Shop info & external links — edited via the /admin panel, stored in content/site.json.
export const SITE = siteData as unknown as SiteInfo;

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
