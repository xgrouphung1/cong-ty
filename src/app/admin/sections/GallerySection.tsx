'use client';

import { LOCALES, LOCALE_FULL, delIn, getIn, setIn, type SectionProps } from '../lib';
import { Btn, Card, Field, IconBtn, ImageField, SectionHeader, TextInput, Toggle } from '../ui';

export default function GallerySection({ data, lang, update }: SectionProps) {
  function addImage() {
    const id = `g-${Date.now().toString(36)}`;
    update((d) => {
      d.gallery.push({ id, src: '' });
      LOCALES.forEach((l) => setIn(d.messages[l], ['gallery', 'items', id], ''));
    });
  }

  function removeImage(id: string) {
    if (!confirm('Xoá ảnh này khỏi thư viện?')) return;
    update((d) => {
      d.gallery = d.gallery.filter((g) => g.id !== id);
      LOCALES.forEach((l) => delIn(d.messages[l], ['gallery', 'items', id]));
    });
  }

  function move(id: string, dir: -1 | 1) {
    update((d) => {
      const i = d.gallery.findIndex((g) => g.id === id);
      const j = i + dir;
      if (i === -1 || j < 0 || j >= d.gallery.length) return;
      [d.gallery[i], d.gallery[j]] = [d.gallery[j], d.gallery[i]];
    });
  }

  return (
    <div>
      <SectionHeader
        title="Hình ảnh"
        subtitle={`${data.gallery.length} ảnh trong mục "Không gian" · thứ tự ↑↓ là thứ tự hiện trên web`}
        actions={<Btn variant="primary" onClick={addImage}>＋ Thêm ảnh</Btn>}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {data.gallery.map((g, i) => (
          <Card key={g.id} className="overflow-hidden">
            {/* Preview */}
            <div className="relative aspect-[16/9] bg-neutral-100">
              {g.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={g.src} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full place-items-center text-sm text-neutral-400">Chưa có ảnh</div>
              )}
              <span className="absolute left-2 top-2 rounded-md bg-black/60 px-2 py-0.5 text-xs font-bold text-white">#{i + 1}</span>
            </div>

            <div className="space-y-3 p-4">
              <ImageField value={g.src} onChange={(src) => update((d) => (d.gallery[i].src = src))} />
              <Field label={`Mô tả ảnh (${LOCALE_FULL[lang]})`}>
                <TextInput
                  value={getIn(data.messages[lang], ['gallery', 'items', g.id]) || ''}
                  onChange={(e) => update((d) => setIn(d.messages[lang], ['gallery', 'items', g.id], e.target.value))}
                  placeholder="Ảnh gì? (hiện khi ảnh lỗi + tốt cho SEO)"
                />
              </Field>
              <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
                <label className="flex items-center gap-2 text-sm text-neutral-600">
                  <Toggle checked={!!g.tall} onChange={(v) => update((d) => (d.gallery[i].tall = v))} />
                  Ảnh cao (chiếm 2 hàng)
                </label>
                <div className="flex items-center gap-0.5">
                  <IconBtn title="Lên trước" disabled={i === 0} onClick={() => move(g.id, -1)}>↑</IconBtn>
                  <IconBtn title="Xuống sau" disabled={i === data.gallery.length - 1} onClick={() => move(g.id, 1)}>↓</IconBtn>
                  <IconBtn title="Xoá ảnh" danger onClick={() => removeImage(g.id)}>🗑️</IconBtn>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
