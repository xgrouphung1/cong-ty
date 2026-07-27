'use client';

import { useMemo, useState } from 'react';
import {
  LOCALES,
  NAMESPACE_LABEL,
  downloadFile,
  flattenLeaves,
  getIn,
  pathKey,
  setIn,
  toCSV,
  type Path,
  type SectionProps,
} from '../lib';
import { Btn, EmptyRow, SectionHeader, Table, Td, TextArea, TextInput, Th } from '../ui';

// Item namespaces are edited in their own sections — hide them here.
const EXCLUDED = ['menu.items', 'reviews.items', 'gallery.items'];

export default function TextsSection({ data, update }: SectionProps) {
  const [search, setSearch] = useState('');
  const [ns, setNs] = useState('all');

  // Canonical key list = union of leaf paths across all three locales.
  const allRows = useMemo(() => {
    const map = new Map<string, Path>();
    for (const l of LOCALES) {
      for (const { path } of flattenLeaves(data.messages[l])) {
        const key = pathKey(path);
        if (!EXCLUDED.some((ex) => key.startsWith(ex + '.'))) map.set(key, path);
      }
    }
    return Array.from(map.entries()).map(([key, path]) => ({ key, path }));
  }, [data.messages]);

  const namespaces = useMemo(() => {
    const seen: string[] = [];
    for (const r of allRows) {
      const top = String(r.path[0]);
      if (!seen.includes(top)) seen.push(top);
    }
    return seen;
  }, [allRows]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allRows.filter((r) => {
      if (ns !== 'all' && String(r.path[0]) !== ns) return false;
      if (!q) return true;
      if (r.key.toLowerCase().includes(q)) return true;
      return LOCALES.some((l) => String(getIn(data.messages[l], r.path) ?? '').toLowerCase().includes(q));
    });
  }, [allRows, ns, search, data.messages]);

  function exportCSV() {
    const head = ['khoa', ...LOCALES];
    const body = allRows.map((r) => [r.key, ...LOCALES.map((l) => String(getIn(data.messages[l], r.path) ?? ''))]);
    downloadFile('noi-dung-chu.csv', toCSV([head, ...body]), 'text/csv');
  }

  return (
    <div>
      <SectionHeader
        title="Nội dung chữ"
        subtitle={`${allRows.length} khóa nội dung · sửa trực tiếp trong bảng, đủ 3 ngôn ngữ cạnh nhau`}
        actions={<Btn onClick={exportCSV}>⬇ Xuất CSV</Btn>}
      />

      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="w-full max-w-xs">
          <TextInput placeholder="🔍 Tìm khóa hoặc nội dung…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setNs('all')}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              ns === 'all' ? 'bg-neutral-900 text-white' : 'bg-white text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            Tất cả
          </button>
          {namespaces.map((n) => (
            <button
              key={n}
              onClick={() => setNs(n)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                ns === n ? 'bg-neutral-900 text-white' : 'bg-white text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {NAMESPACE_LABEL[n] || n}
            </button>
          ))}
        </div>
      </div>

      <Table
        head={
          <>
            <Th className="w-56">Khóa</Th>
            <Th>🇻🇳 Tiếng Việt</Th>
            <Th>🇬🇧 English</Th>
            <Th>🇯🇵 日本語</Th>
          </>
        }
      >
        {rows.length === 0 && <EmptyRow colSpan={4} text="Không có nội dung nào khớp bộ lọc." />}
        {rows.map((r) => {
          const viVal = String(getIn(data.messages.vi, r.path) ?? '');
          const long = viVal.length > 60;
          return (
            <tr key={r.key} className="align-top hover:bg-neutral-50/70">
              <Td className="pt-4">
                <div className="font-mono text-xs text-neutral-500">{r.key}</div>
                <div className="mt-0.5 text-[11px] text-neutral-400">{NAMESPACE_LABEL[String(r.path[0])] || ''}</div>
              </Td>
              {LOCALES.map((l) => {
                const val = String(getIn(data.messages[l], r.path) ?? '');
                const missing = val.trim() === '';
                const common = {
                  value: val,
                  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                    update((d) => setIn(d.messages[l], r.path, e.target.value)),
                  className: missing ? '!border-amber-300 !bg-amber-50/60' : '',
                } as const;
                return (
                  <Td key={l} className="min-w-[220px]">
                    {long ? <TextArea rows={3} {...common} /> : <TextInput {...common} />}
                  </Td>
                );
              })}
            </tr>
          );
        })}
      </Table>

      <p className="mt-3 text-xs text-neutral-400">
        Ô nền vàng = bản dịch còn trống. Tên món / đánh giá / mô tả ảnh được sửa trong mục riêng của chúng.
      </p>
    </div>
  );
}
