'use client';

import { useMemo, useState } from 'react';
import {
  CATEGORIES,
  LOCALES,
  LOCALE_FULL,
  categoryColor,
  categoryLabel,
  delIn,
  downloadFile,
  getIn,
  setIn,
  toCSV,
  type MenuItem,
  type SectionProps,
} from '../lib';
import {
  Badge,
  Btn,
  EmptyRow,
  Field,
  IconBtn,
  ImageField,
  Modal,
  NumberInput,
  SectionHeader,
  Select,
  Table,
  Td,
  TextArea,
  TextInput,
  Th,
  Toggle,
} from '../ui';

export default function MenuSection({ data, lang, update }: SectionProps) {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('all');
  const [editingId, setEditingId] = useState<string | null>(null);

  const name = (id: string) => getIn(data.messages[lang], ['menu', 'items', id, 'name']) || '';

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.menu.filter((m) => {
      if (cat !== 'all' && m.category !== cat) return false;
      if (!q) return true;
      return m.id.toLowerCase().includes(q) || LOCALES.some((l) => String(getIn(data.messages[l], ['menu', 'items', m.id, 'name']) || '').toLowerCase().includes(q));
    });
  }, [data, search, cat]);

  // Move an item up/down among items OF THE SAME CATEGORY (the site groups by category).
  function move(id: string, dir: -1 | 1) {
    update((d) => {
      const i = d.menu.findIndex((m) => m.id === id);
      if (i === -1) return;
      let j = i + dir;
      while (j >= 0 && j < d.menu.length && d.menu[j].category !== d.menu[i].category) j += dir;
      if (j < 0 || j >= d.menu.length) return;
      [d.menu[i], d.menu[j]] = [d.menu[j], d.menu[i]];
    });
  }
  const hasNeighbor = (id: string, dir: -1 | 1) => {
    const i = data.menu.findIndex((m) => m.id === id);
    for (let j = i + dir; j >= 0 && j < data.menu.length; j += dir) {
      if (data.menu[j].category === data.menu[i].category) return true;
    }
    return false;
  };

  function addItem() {
    const id = `mon-${Date.now().toString(36)}`;
    update((d) => {
      d.menu.push({ id, category: cat === 'all' ? 'trotters' : cat, price: 0 });
      LOCALES.forEach((l) => setIn(d.messages[l], ['menu', 'items', id, 'name'], ''));
    });
    setEditingId(id);
  }

  function removeItem(id: string) {
    if (!confirm(`Xoá món "${name(id) || id}" khỏi thực đơn?`)) return;
    update((d) => {
      d.menu = d.menu.filter((m) => m.id !== id);
      LOCALES.forEach((l) => delIn(d.messages[l], ['menu', 'items', id]));
    });
  }

  function exportCSV() {
    const head = ['id', 'danh_muc', 'gia_yen', 'ban_chay', 'mien_phi', 'anh', ...LOCALES.flatMap((l) => [`ten_${l}`, `mo_ta_${l}`])];
    const body = data.menu.map((m) => [
      m.id,
      categoryLabel(m.category),
      m.price,
      m.bestseller ? 'x' : '',
      m.free ? 'x' : '',
      m.image || '',
      ...LOCALES.flatMap((l) => [
        getIn(data.messages[l], ['menu', 'items', m.id, 'name']) || '',
        getIn(data.messages[l], ['menu', 'items', m.id, 'desc']) || '',
      ]),
    ]);
    downloadFile('thuc-don.csv', toCSV([head, ...body]), 'text/csv');
  }

  const editing = editingId ? data.menu.find((m) => m.id === editingId) : null;

  return (
    <div>
      <SectionHeader
        title="Thực đơn"
        subtitle={`${data.menu.length} món · giá tính bằng Yên (¥) · thứ tự ↑↓ là thứ tự hiện trên web trong từng danh mục`}
        actions={
          <>
            <Btn onClick={exportCSV}>⬇ Xuất CSV</Btn>
            <Btn variant="primary" onClick={addItem}>＋ Thêm món</Btn>
          </>
        }
      />

      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="w-full max-w-xs">
          <TextInput placeholder="🔍 Tìm theo tên món…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[{ value: 'all', label: `Tất cả (${data.menu.length})` }, ...CATEGORIES.map((c) => ({ value: c.value, label: `${c.label} (${data.menu.filter((m) => m.category === c.value).length})` }))].map((c) => (
            <button
              key={c.value}
              onClick={() => setCat(c.value)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                cat === c.value ? 'bg-neutral-900 text-white' : 'bg-white text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <Table
        head={
          <>
            <Th className="w-20">Thứ tự</Th>
            <Th className="w-14">Ảnh</Th>
            <Th>Tên món ({LOCALE_FULL[lang]})</Th>
            <Th className="w-32">Danh mục</Th>
            <Th className="w-28">Giá (¥)</Th>
            <Th className="w-24 text-center">Bán chạy</Th>
            <Th className="w-24 text-center">Miễn phí</Th>
            <Th className="w-24 text-right">Thao tác</Th>
          </>
        }
      >
        {rows.length === 0 && <EmptyRow colSpan={8} text="Không có món nào khớp bộ lọc." />}
        {rows.map((m) => {
          const i = data.menu.findIndex((x) => x.id === m.id);
          return (
            <tr key={m.id} className="hover:bg-neutral-50/70">
              <Td>
                <div className="flex items-center gap-0.5">
                  <IconBtn title="Lên" disabled={!hasNeighbor(m.id, -1)} onClick={() => move(m.id, -1)}>↑</IconBtn>
                  <IconBtn title="Xuống" disabled={!hasNeighbor(m.id, 1)} onClick={() => move(m.id, 1)}>↓</IconBtn>
                </div>
              </Td>
              <Td>
                {m.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.image} alt="" className="h-9 w-9 rounded-md border border-neutral-200 object-cover" />
                ) : (
                  <div className="grid h-9 w-9 place-items-center rounded-md bg-neutral-100 text-xs text-neutral-300">—</div>
                )}
              </Td>
              <Td>
                <button onClick={() => setEditingId(m.id)} className="text-left font-medium text-neutral-900 hover:text-red-700 hover:underline">
                  {name(m.id) || <span className="italic text-neutral-400">(chưa đặt tên {lang.toUpperCase()})</span>}
                </button>
                <div className="text-xs text-neutral-400">{m.id}</div>
              </Td>
              <Td>
                <Badge className={categoryColor(m.category)}>{categoryLabel(m.category)}</Badge>
              </Td>
              <Td>
                {m.free ? (
                  <span className="text-sm font-semibold text-emerald-600">0 (tặng)</span>
                ) : (
                  <NumberInput
                    className="!w-24 !py-1"
                    min={0}
                    value={m.price}
                    onChange={(e) => update((d) => (d.menu[i].price = Number(e.target.value)))}
                  />
                )}
              </Td>
              <Td className="text-center">
                <Toggle checked={!!m.bestseller} onChange={(v) => update((d) => (d.menu[i].bestseller = v))} title="Gắn nhãn Best-seller" />
              </Td>
              <Td className="text-center">
                <Toggle checked={!!m.free} onChange={(v) => update((d) => (d.menu[i].free = v))} title="Món miễn phí" />
              </Td>
              <Td className="text-right">
                <div className="flex justify-end gap-0.5">
                  <IconBtn title="Sửa chi tiết" onClick={() => setEditingId(m.id)}>✏️</IconBtn>
                  <IconBtn title="Xoá" danger onClick={() => removeItem(m.id)}>🗑️</IconBtn>
                </div>
              </Td>
            </tr>
          );
        })}
      </Table>

      {/* Detail modal */}
      {editing && (
        <Modal title={`Sửa món — ${name(editing.id) || editing.id}`} onClose={() => setEditingId(null)} wide>
          <MenuItemForm item={editing} data={data} update={update} />
        </Modal>
      )}
    </div>
  );
}

function MenuItemForm({ item, data, update }: { item: MenuItem; data: SectionProps['data']; update: SectionProps['update'] }) {
  const i = data.menu.findIndex((m) => m.id === item.id);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Danh mục">
          <Select value={item.category} onChange={(v) => update((d) => (d.menu[i].category = v))} options={CATEGORIES} />
        </Field>
        <Field label="Giá (¥)">
          <NumberInput min={0} value={item.price} disabled={!!item.free} onChange={(e) => update((d) => (d.menu[i].price = Number(e.target.value)))} />
        </Field>
        <div className="flex items-end gap-5 pb-1">
          <label className="flex items-center gap-2 text-sm"><Toggle checked={!!item.bestseller} onChange={(v) => update((d) => (d.menu[i].bestseller = v))} /> Bán chạy</label>
          <label className="flex items-center gap-2 text-sm"><Toggle checked={!!item.free} onChange={(v) => update((d) => (d.menu[i].free = v))} /> Miễn phí</label>
        </div>
      </div>

      <Field label="Ảnh món (có ảnh sẽ hiện ở phần Gợi ý)">
        <ImageField value={item.image || ''} onChange={(src) => update((d) => (src ? (d.menu[i].image = src) : delete d.menu[i].image))} />
      </Field>

      {/* One block per language */}
      <div className="space-y-4">
        {LOCALES.map((l) => (
          <div key={l} className="rounded-lg border border-neutral-200 p-3.5">
            <div className="mb-2.5 text-xs font-bold uppercase tracking-wide text-neutral-400">{LOCALE_FULL[l]}</div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Tên món">
                <TextInput
                  value={getIn(data.messages[l], ['menu', 'items', item.id, 'name']) || ''}
                  onChange={(e) => update((d) => setIn(d.messages[l], ['menu', 'items', item.id, 'name'], e.target.value))}
                />
              </Field>
              <Field label="Mô tả (tuỳ chọn)">
                <TextArea
                  rows={1}
                  value={getIn(data.messages[l], ['menu', 'items', item.id, 'desc']) || ''}
                  onChange={(e) => update((d) => setIn(d.messages[l], ['menu', 'items', item.id, 'desc'], e.target.value))}
                />
              </Field>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
