'use client';

import { LOCALE_FULL, getIn, setIn, type SectionProps } from '../lib';
import { Btn, Card, Field, NumberInput, SectionHeader, TextInput } from '../ui';

export default function SiteSection({ data, lang, update }: SectionProps) {
  const s = data.site;
  const visit = (key: string) => getIn(data.messages[lang], ['visit', key]) || '';
  const setVisit = (key: string, val: string) => update((d) => setIn(d.messages[lang], ['visit', key], val));

  // Build tel:+81... automatically from the display phone number.
  function autoTelHref() {
    const digits = s.tel.replace(/[^\d+]/g, '');
    update((d) => (d.site.telHref = `tel:${digits}`));
  }

  return (
    <div>
      <SectionHeader title="Thông tin quán" subtitle="Liên hệ, bản đồ, liên kết đặt món và thông tin hiển thị ở mục Ghé quán." />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Per-language display info */}
        <Card className="p-5 lg:col-span-2">
          <h2 className="mb-1 font-bold text-neutral-900">Thông tin hiển thị — {LOCALE_FULL[lang]}</h2>
          <p className="mb-4 text-sm text-neutral-500">Hiện ở mục &quot;Ghé quán&quot;. Đổi ngôn ngữ ở thanh trên để nhập cho ngôn ngữ khác.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Địa chỉ">
              <TextInput value={visit('address')} onChange={(e) => setVisit('address', e.target.value)} />
            </Field>
            <Field label="Giờ mở cửa">
              <TextInput value={visit('hours')} onChange={(e) => setVisit('hours', e.target.value)} />
            </Field>
            <Field label="Di chuyển / ga tàu">
              <TextInput value={visit('access')} onChange={(e) => setVisit('access', e.target.value)} />
            </Field>
            <Field label="Chỗ ngồi">
              <TextInput value={visit('seats')} onChange={(e) => setVisit('seats', e.target.value)} />
            </Field>
          </div>
        </Card>

        {/* Contact */}
        <Card className="p-5">
          <h2 className="mb-4 font-bold text-neutral-900">📞 Liên hệ</h2>
          <div className="space-y-3">
            <Field label="Số điện thoại (hiển thị)">
              <TextInput value={s.tel} onChange={(e) => update((d) => (d.site.tel = e.target.value))} />
            </Field>
            <Field label="Link bấm-để-gọi" hint="Dạng tel:+81…; bấm nút bên dưới để tạo tự động từ số hiển thị.">
              <div className="flex gap-2">
                <TextInput value={s.telHref} onChange={(e) => update((d) => (d.site.telHref = e.target.value))} />
                <Btn onClick={autoTelHref} className="whitespace-nowrap">⚙ Tự tạo</Btn>
              </div>
            </Field>
            <Field label="Instagram" hint="Để # nếu chưa có.">
              <TextInput value={s.instagram} onChange={(e) => update((d) => (d.site.instagram = e.target.value))} />
            </Field>
          </div>
        </Card>

        {/* Ordering links */}
        <Card className="p-5">
          <h2 className="mb-4 font-bold text-neutral-900">🛵 Đặt món / liên kết ngoài</h2>
          <div className="space-y-3">
            <Field label="Wolt (giao hàng)">
              <TextInput value={s.wolt} onChange={(e) => update((d) => (d.site.wolt = e.target.value))} />
            </Field>
            <Field label="Hotpepper">
              <TextInput value={s.hotpepper} onChange={(e) => update((d) => (d.site.hotpepper = e.target.value))} />
            </Field>
          </div>
        </Card>

        {/* Map */}
        <Card className="p-5 lg:col-span-2">
          <h2 className="mb-4 font-bold text-neutral-900">🗺️ Bản đồ & vị trí</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Link chỉ đường (Google Maps)">
              <TextInput value={s.mapsUrl} onChange={(e) => update((d) => (d.site.mapsUrl = e.target.value))} />
            </Field>
            <Field label="Link nhúng bản đồ" hint="Kết thúc bằng &output=embed">
              <TextInput value={s.mapEmbed} onChange={(e) => update((d) => (d.site.mapEmbed = e.target.value))} />
            </Field>
            <Field label="Vĩ độ (lat)">
              <NumberInput step="any" value={s.geo.lat} onChange={(e) => update((d) => (d.site.geo.lat = Number(e.target.value)))} />
            </Field>
            <Field label="Kinh độ (lng)">
              <NumberInput step="any" value={s.geo.lng} onChange={(e) => update((d) => (d.site.geo.lng = Number(e.target.value)))} />
            </Field>
          </div>
          {/* Live preview of the embed */}
          {s.mapEmbed && (
            <div className="mt-4 overflow-hidden rounded-lg border border-neutral-200">
              <iframe src={s.mapEmbed} title="Xem trước bản đồ" loading="lazy" className="h-56 w-full" />
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
