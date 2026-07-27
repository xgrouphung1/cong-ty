'use client';

import { LOCALES, LOCALE_FULL, flattenLeaves, getIn, downloadFile, pathKey, type SectionProps, type Locale } from '../lib';
import { Btn, Card, SectionHeader, StatCard } from '../ui';

export default function Dashboard({ data, go }: SectionProps) {
  const catCount = new Set(data.menu.map((m) => m.category)).size;
  const avgStars = data.reviews.length
    ? (data.reviews.reduce((s, r) => s + r.stars, 0) / data.reviews.length).toFixed(1)
    : '—';

  // Translation completeness: canonical key set = union of leaf paths across locales.
  const keySet = new Map<string, (string | number)[]>();
  for (const l of LOCALES) {
    for (const { path } of flattenLeaves(data.messages[l])) keySet.set(pathKey(path), path);
  }
  const total = keySet.size;
  const filled: Record<Locale, number> = { vi: 0, en: 0, ja: 0 };
  for (const l of LOCALES) {
    for (const path of Array.from(keySet.values())) {
      const v = getIn(data.messages[l], path);
      if (v !== undefined && v !== null && String(v).trim() !== '') filled[l]++;
    }
  }

  function exportAll() {
    downloadFile(
      'noi-dung-website.json',
      JSON.stringify(
        { menu: data.menu, reviews: data.reviews, gallery: data.gallery, site: data.site, messages: data.messages },
        null,
        2
      ),
      'application/json'
    );
  }

  return (
    <div>
      <SectionHeader
        title="Tổng quan"
        subtitle="Toàn cảnh nội dung website — bấm vào từng thẻ để đi tới mục tương ứng."
        actions={<Btn onClick={exportAll}>📦 Xuất toàn bộ dữ liệu (JSON)</Btn>}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="🍽️" label="Món trong thực đơn" value={data.menu.length} sub={`${catCount} danh mục`} onClick={() => go('menu')} />
        <StatCard icon="🖼️" label="Ảnh thư viện" value={data.gallery.length} sub="mục Không gian" onClick={() => go('gallery')} />
        <StatCard icon="⭐" label="Đánh giá khách" value={data.reviews.length} sub={`trung bình ${avgStars} ★`} onClick={() => go('reviews')} />
        <StatCard icon="📝" label="Khóa nội dung chữ" value={total} sub="3 ngôn ngữ" onClick={() => go('texts')} />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {/* Translation completeness */}
        <Card className="p-5">
          <h2 className="mb-1 font-bold text-neutral-900">Độ hoàn thiện bản dịch</h2>
          <p className="mb-4 text-sm text-neutral-500">Số ô chữ đã điền trên tổng số {total} khóa nội dung.</p>
          <div className="space-y-4">
            {LOCALES.map((l) => {
              const pct = total ? Math.round((filled[l] / total) * 100) : 0;
              return (
                <div key={l}>
                  <div className="mb-1 flex items-baseline justify-between text-sm">
                    <span className="font-medium">{LOCALE_FULL[l]}</span>
                    <span className="text-neutral-500">
                      {filled[l]}/{total} · {pct}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-neutral-100">
                    <div
                      className={`h-full rounded-full ${pct === 100 ? 'bg-emerald-500' : pct >= 90 ? 'bg-amber-400' : 'bg-red-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          {LOCALES.some((l) => filled[l] < total) && (
            <button onClick={() => go('texts')} className="mt-4 text-sm font-semibold text-red-700 hover:underline">
              → Bổ sung bản dịch còn thiếu trong mục Nội dung chữ
            </button>
          )}
        </Card>

        {/* Workflow */}
        <Card className="p-5">
          <h2 className="mb-1 font-bold text-neutral-900">Quy trình cập nhật website</h2>
          <p className="mb-4 text-sm text-neutral-500">Website là trang tĩnh — sửa xong cần deploy lại thì bản trên mạng mới đổi.</p>
          <ol className="space-y-3">
            {[
              ['1', 'Sửa nội dung trong trang admin này, bấm Lưu thay đổi (hoặc Ctrl+S).'],
              ['2', 'Mở localhost:3000/vi kiểm tra kết quả (nhấn F5 tải lại trang).'],
              ['3', 'Deploy: chạy vercel --prod trong terminal (hoặc git push nếu dùng GitHub).'],
            ].map(([n, text]) => (
              <li key={n} className="flex gap-3">
                <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-red-700 text-xs font-bold text-white">{n}</span>
                <span className="text-sm text-neutral-700">{text}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 rounded-lg bg-amber-50 px-3 py-2.5 text-xs text-amber-800">
            💡 Nút <b>Lưu</b> ghi vào file trên máy của bạn — bản trên Vercel chỉ thay đổi sau khi deploy lại.
          </div>
        </Card>
      </div>
    </div>
  );
}
