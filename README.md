# 豚足のかどや — Tonsoku no Kadoya (Landing page)

Website quảng cáo **cinematic, đa ngôn ngữ** cho quán chân giò trứ danh **豚足のかどや** ở Namba, Osaka.
Dự án **DEMO cá nhân cho mục đích học tập** — không phải trang chính thức của quán.

Concept: *"digital izakaya về đêm"* — tối, ấm, điện ảnh; đỏ đèn lồng + vàng cháy + giấy washi;
serif Nhật (Shippori Mincho) + Noto Sans; grain + parallax + sticky-scroll + count-up.

## Tech stack
- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (design tokens tuỳ biến)
- **Framer Motion** (parallax, scroll-reveal, sticky-scroll, marquee, count-up)
- **next-intl** — đa ngôn ngữ **VI / EN / JA** (định tuyến theo locale, dịch đầy đủ)
- **next/image** — ảnh tối ưu (avif/webp), asset local trong `public/img`
- SEO: metadata + OpenGraph theo từng ngôn ngữ + **JSON-LD schema Restaurant**

## Chạy dự án
```bash
npm install          # cài dependencies (đã cài sẵn)
npm run dev          # chạy dev  → http://localhost:3000  (tự chuyển tới /vi)
npm run build        # build production (đã pass ✓)
npm run start        # chạy bản production sau khi build
```
Đổi ngôn ngữ bằng nút **VI / EN / 日本語** trên thanh nav (đổi luôn URL: `/vi`, `/en`, `/ja`).

## Cấu trúc thư mục
```
cong ty/
├─ messages/                 # Nội dung dịch (nguồn duy nhất cho mọi chữ hiển thị)
│  ├─ vi.json  en.json  ja.json
├─ public/img/               # Ảnh thật (LoremFlickr) — hero, trotter, skewers, gallery...
├─ src/
│  ├─ app/
│  │  ├─ globals.css         # Tailwind + tokens + utilities (grain, cine-overlay...)
│  │  └─ [locale]/
│  │     ├─ layout.tsx       # <html>, font Google, provider i18n, metadata, JSON-LD grain
│  │     └─ page.tsx         # Ghép các section theo thứ tự
│  ├─ components/            # 1 file / 1 section + helpers
│  │  ├─ Nav, Hero, Marquee, StatBar, Story, Signature, MenuSection,
│  │  │  Kitchen, Gallery, Rules, Reviews, Faq, Visit, Footer, StickyCta
│  │  └─ Reveal, CountUp, OpenStatus, LanguageSwitcher, Grain, JsonLd  (helpers)
│  ├─ data/                  # Dữ liệu KHÔNG dịch: menu.ts, gallery.ts, reviews.ts, site.ts
│  ├─ i18n/                  # routing.ts, request.ts, navigation.ts (next-intl)
│  └─ middleware.ts          # Middleware định tuyến locale
├─ _legacy/index.html        # Bản landing 1-file cũ (lưu lại tham khảo)
├─ tailwind.config.ts  next.config.mjs  tsconfig.json  postcss.config.js
└─ docs/design-guidelines.md # Hệ thống thiết kế (màu, chữ, spacing, motion)
```

## Cần thay trước khi dùng thật
- **Số điện thoại**: đang là placeholder `+81-6-0000-0000` (sửa trong `src/data/site.ts`).
- **Ảnh**: đang dùng ảnh **LoremFlickr** (Flickr theo từ khoá) làm minh hoạ — thay bằng ảnh thật của quán trong `public/img/` (giữ nguyên tên file là xong).
- **Số liệu review/rating** trong `StatBar` và `JsonLd` mang tính minh hoạ.

## Ghi chú
Thông tin quán tham khảo từ Google Maps / Hotpepper / Tripadvisor. Đây là bản demo, không liên kết chính thức với nhà hàng.
