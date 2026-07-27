import { promises as fs } from 'fs';
import path from 'path';

// All content files are read/written on the local filesystem.
// This works when running locally (npm run dev / npm start). On a read-only host
// (e.g. Vercel production) writes will fail — that's expected: edit locally, then redeploy.

const ROOT = process.cwd();
export const LOCALES = ['vi', 'en', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];

function contentPath(name: string) {
  return path.join(ROOT, 'content', `${name}.json`);
}
function messagesPath(locale: string) {
  return path.join(ROOT, 'messages', `${locale}.json`);
}

async function readJson<T>(file: string): Promise<T> {
  const raw = await fs.readFile(file, 'utf8');
  return JSON.parse(raw) as T;
}

async function writeJson(file: string, data: unknown): Promise<void> {
  await fs.writeFile(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

// ---- Reads ----------------------------------------------------------------

export async function readAllContent() {
  const [menu, reviews, gallery, site] = await Promise.all([
    readJson<unknown>(contentPath('menu')),
    readJson<unknown>(contentPath('reviews')),
    readJson<unknown>(contentPath('gallery')),
    readJson<unknown>(contentPath('site')),
  ]);
  const messagesEntries = await Promise.all(
    LOCALES.map(async (l) => [l, await readJson<Record<string, unknown>>(messagesPath(l))] as const)
  );
  const messages = Object.fromEntries(messagesEntries) as Record<Locale, Record<string, unknown>>;
  return { menu, reviews, gallery, site, messages };
}

// ---- Writes ---------------------------------------------------------------

type SavePayload = {
  menu?: unknown;
  reviews?: unknown;
  gallery?: unknown;
  site?: unknown;
  messages?: Partial<Record<Locale, Record<string, unknown>>>;
};

export async function saveContent(payload: SavePayload): Promise<void> {
  const tasks: Promise<void>[] = [];

  if (payload.menu !== undefined) tasks.push(writeJson(contentPath('menu'), payload.menu));
  if (payload.reviews !== undefined) tasks.push(writeJson(contentPath('reviews'), payload.reviews));
  if (payload.gallery !== undefined) tasks.push(writeJson(contentPath('gallery'), payload.gallery));
  if (payload.site !== undefined) tasks.push(writeJson(contentPath('site'), payload.site));

  if (payload.messages) {
    for (const locale of LOCALES) {
      const incoming = payload.messages[locale];
      if (!incoming) continue;
      // Merge onto the existing file so no untouched keys are lost.
      const current = await readJson<Record<string, unknown>>(messagesPath(locale));
      const merged = deepMerge(current, incoming);
      tasks.push(writeJson(messagesPath(locale), merged));
    }
  }

  await Promise.all(tasks);
}

// Deep-merge plain objects; arrays and primitives from `source` replace `target`.
function deepMerge(target: any, source: any): any {
  if (Array.isArray(source) || typeof source !== 'object' || source === null) return source;
  const out: any = { ...target };
  for (const key of Object.keys(source)) {
    const s = source[key];
    if (s && typeof s === 'object' && !Array.isArray(s) && typeof out[key] === 'object' && out[key] !== null && !Array.isArray(out[key])) {
      out[key] = deepMerge(out[key], s);
    } else {
      out[key] = s;
    }
  }
  return out;
}
