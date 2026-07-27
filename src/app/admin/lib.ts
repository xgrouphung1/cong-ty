// Shared types, constants and helpers for the admin panel (client side).

export type Locale = 'vi' | 'en' | 'ja';
export const LOCALES: Locale[] = ['vi', 'en', 'ja'];
export const LOCALE_LABEL: Record<Locale, string> = { vi: '🇻🇳 VI', en: '🇬🇧 EN', ja: '🇯🇵 JA' };
export const LOCALE_FULL: Record<Locale, string> = { vi: 'Tiếng Việt', en: 'English', ja: '日本語' };

export type MenuItem = {
  id: string;
  category: string;
  price: number;
  image?: string;
  bestseller?: boolean;
  free?: boolean;
};
export type Review = { id: string; initials: string; stars: number; source: string };
export type GalleryImage = { id: string; src: string; tall?: boolean };
export type SiteInfo = {
  mapsUrl: string;
  mapEmbed: string;
  wolt: string;
  hotpepper: string;
  instagram: string;
  tel: string;
  telHref: string;
  geo: { lat: number; lng: number };
};
export type Msgs = Record<string, any>;
export type Data = {
  menu: MenuItem[];
  reviews: Review[];
  gallery: GalleryImage[];
  site: SiteInfo;
  messages: Record<Locale, Msgs>;
};

// A section receives the draft data, the active text-language, an updater that
// clones + mutates the draft (marking it dirty), and a navigation callback.
export type UpdateFn = (mutate: (d: Data) => void) => void;
export type SectionProps = { data: Data; lang: Locale; update: UpdateFn; go: (section: string) => void };

export const CATEGORIES = [
  { value: 'trotters', label: 'Chân giò', color: 'bg-red-100 text-red-700' },
  { value: 'skewers', label: 'Xiên nướng', color: 'bg-amber-100 text-amber-700' },
  { value: 'offal', label: 'Nội tạng', color: 'bg-orange-100 text-orange-700' },
  { value: 'drinks', label: 'Đồ uống', color: 'bg-sky-100 text-sky-700' },
];
export const categoryLabel = (v: string) => CATEGORIES.find((c) => c.value === v)?.label || v;
export const categoryColor = (v: string) =>
  CATEGORIES.find((c) => c.value === v)?.color || 'bg-neutral-100 text-neutral-600';

export const SOURCES = ['Google', 'Tripadvisor', 'Hotpepper'];

// Friendly Vietnamese names for top-level message namespaces (Texts section).
export const NAMESPACE_LABEL: Record<string, string> = {
  meta: 'SEO / Meta',
  nav: 'Menu điều hướng',
  status: 'Trạng thái mở cửa',
  common: 'Nút bấm chung',
  hero: 'Màn hình đầu',
  stats: 'Nhãn thống kê',
  story: 'Câu chuyện',
  signature: 'Món tủ',
  menu: 'Thực đơn (tiêu đề)',
  kitchen: 'Hậu trường',
  gallery: 'Không gian (tiêu đề)',
  rules: 'Luật quán',
  reviews: 'Đánh giá (tiêu đề)',
  faq: 'Hỏi & Đáp',
  visit: 'Ghé quán',
  footer: 'Chân trang',
  alt: 'Mô tả ảnh (SEO)',
};

// ---- Nested object helpers -------------------------------------------------

export type Path = (string | number)[];

export function getIn(obj: any, path: Path): any {
  return path.reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

export function setIn(obj: any, path: Path, val: any) {
  let o = obj;
  for (let i = 0; i < path.length - 1; i++) {
    const k = path[i];
    if (o[k] == null || typeof o[k] !== 'object') {
      // Create an array when the next segment is numeric, else an object.
      o[k] = typeof path[i + 1] === 'number' ? [] : {};
    }
    o = o[k];
  }
  o[path[path.length - 1]] = val;
}

export function delIn(obj: any, path: Path) {
  const parent = getIn(obj, path.slice(0, -1));
  if (parent && typeof parent === 'object') delete parent[path[path.length - 1]];
}

// Flatten an object into leaf rows [path, value]. Numbers in paths mark array indices.
export function flattenLeaves(obj: any, base: Path = []): { path: Path; value: any }[] {
  if (obj == null) return [];
  if (typeof obj !== 'object') return [{ path: base, value: obj }];
  const rows: { path: Path; value: any }[] = [];
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => rows.push(...flattenLeaves(v, [...base, i])));
  } else {
    for (const k of Object.keys(obj)) rows.push(...flattenLeaves(obj[k], [...base, k]));
  }
  return rows;
}

export const pathKey = (p: Path) => p.join('.');

// ---- Download / export helpers ---------------------------------------------

export function downloadFile(filename: string, content: string, mime = 'text/plain') {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// CSV prefixed with a BOM so Excel opens UTF-8 (Vietnamese/Japanese) correctly.
const BOM = String.fromCharCode(0xfeff);
export function toCSV(rows: (string | number | boolean | undefined)[][]): string {
  const esc = (v: any) => {
    const s = v == null ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return BOM + rows.map((r) => r.map(esc).join(',')).join('\n');
}
