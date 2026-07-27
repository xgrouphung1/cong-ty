'use client';

import { LOCALES, LOCALE_FULL, SOURCES, delIn, getIn, setIn, type SectionProps } from '../lib';
import { Btn, EmptyRow, IconBtn, SectionHeader, Select, Table, Td, TextArea, TextInput, Th } from '../ui';

export default function ReviewsSection({ data, lang, update }: SectionProps) {
  function addReview() {
    const id = `r-${Date.now().toString(36)}`;
    update((d) => {
      d.reviews.push({ id, initials: '', stars: 5, source: 'Google' });
      LOCALES.forEach((l) => {
        setIn(d.messages[l], ['reviews', 'items', id, 'name'], '');
        setIn(d.messages[l], ['reviews', 'items', id, 'body'], '');
      });
    });
  }

  function removeReview(id: string) {
    const name = getIn(data.messages[lang], ['reviews', 'items', id, 'name']) || id;
    if (!confirm(`Xoá đánh giá của "${name}"?`)) return;
    update((d) => {
      d.reviews = d.reviews.filter((r) => r.id !== id);
      LOCALES.forEach((l) => delIn(d.messages[l], ['reviews', 'items', id]));
    });
  }

  return (
    <div>
      <SectionHeader
        title="Đánh giá khách hàng"
        subtitle={`${data.reviews.length} đánh giá · tên & nội dung sửa theo ngôn ngữ đang chọn (${LOCALE_FULL[lang]})`}
        actions={<Btn variant="primary" onClick={addReview}>＋ Thêm đánh giá</Btn>}
      />

      <Table
        head={
          <>
            <Th className="w-24">Chữ tắt</Th>
            <Th className="w-48">Tên khách</Th>
            <Th className="w-32">Sao</Th>
            <Th className="w-36">Nguồn</Th>
            <Th>Nội dung ({LOCALE_FULL[lang]})</Th>
            <Th className="w-16 text-right">Xoá</Th>
          </>
        }
      >
        {data.reviews.length === 0 && <EmptyRow colSpan={6} text="Chưa có đánh giá nào — bấm ＋ Thêm đánh giá." />}
        {data.reviews.map((r, i) => (
          <tr key={r.id} className="align-top hover:bg-neutral-50/70">
            <Td className="pt-4">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-red-700/10 text-xs font-bold text-red-700">
                  {r.initials || '?'}
                </span>
                <TextInput
                  className="!w-14 !px-2 text-center uppercase"
                  maxLength={3}
                  value={r.initials}
                  onChange={(e) => update((d) => (d.reviews[i].initials = e.target.value.toUpperCase()))}
                />
              </div>
            </Td>
            <Td className="pt-4">
              <TextInput
                value={getIn(data.messages[lang], ['reviews', 'items', r.id, 'name']) || ''}
                placeholder={`Tên (${lang.toUpperCase()})`}
                onChange={(e) => update((d) => setIn(d.messages[lang], ['reviews', 'items', r.id, 'name'], e.target.value))}
              />
            </Td>
            <Td className="pt-4">
              <Select
                value={String(r.stars)}
                onChange={(v) => update((d) => (d.reviews[i].stars = Number(v)))}
                options={[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${'★'.repeat(n)} (${n})` }))}
              />
            </Td>
            <Td className="pt-4">
              <Select
                value={r.source}
                onChange={(v) => update((d) => (d.reviews[i].source = v))}
                options={SOURCES.map((s) => ({ value: s, label: s }))}
              />
            </Td>
            <Td className="min-w-[260px] pt-4">
              <TextArea
                rows={2}
                value={getIn(data.messages[lang], ['reviews', 'items', r.id, 'body']) || ''}
                placeholder={`Nội dung đánh giá (${lang.toUpperCase()})`}
                onChange={(e) => update((d) => setIn(d.messages[lang], ['reviews', 'items', r.id, 'body'], e.target.value))}
              />
            </Td>
            <Td className="pt-4 text-right">
              <IconBtn title="Xoá đánh giá" danger onClick={() => removeReview(r.id)}>🗑️</IconBtn>
            </Td>
          </tr>
        ))}
      </Table>

      <p className="mt-3 text-xs text-neutral-400">
        💡 Đổi ngôn ngữ ở thanh trên để nhập tên & nội dung cho English / 日本語 — sao, nguồn, chữ tắt dùng chung.
      </p>
    </div>
  );
}
