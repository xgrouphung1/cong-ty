# Design Guidelines — 豚足のかどや

Concept: **"digital izakaya về đêm"** — cinematic, dark, warm, editorial. Ưu tiên cảm giác có gu, chân thật kiểu Osaka; motion tinh tế, không lòe loẹt.

## Màu (tokens — `tailwind.config.ts`)
| Token | Hex | Dùng cho |
|---|---|---|
| `lantern` / `lantern-deep` | `#b3252b` / `#7d1418` | Accent chính (nút, badge, điểm nhấn) |
| `gold` / `gold-soft` | `#d99a2b` / `#e8b74e` | Kicker, số liệu, viền, chi tiết |
| `charcoal` | `#161210` | Nền chủ đạo |
| `ink` | `#221c18` | Nền section xen kẽ |
| `washi` / `paper` | `#f4ead6` / `#efe3c9` | Chữ chính / nền sáng |
| `muted` | `#a8977c` | Chữ phụ, caption |

Nguyên tắc: nền tối + neutral ấm chiếm phần lớn; **đỏ/vàng chỉ là accent, dùng tiết chế**.

## Typography
- **Display**: `Shippori Mincho` (serif Nhật) — heading, wordmark, số liệu. Tương phản size lớn.
- **Body**: `Noto Sans` (+ `Noto Sans JP` fallback cho glyph Nhật) — dễ đọc đa ngôn ngữ, hỗ trợ dấu tiếng Việt.
- Kicker: `tracking-romaji` (0.35em), uppercase, gold, cỡ nhỏ.
- `.sec-title`: `clamp(1.9rem, 4.6vw, 3.2rem)`, leading chặt.

## Không gian & bố cục
- Container: `max-w-editorial` (78rem).
- Section: `.section` = `px-5 py-20 md:px-8 md:py-28`.
- Bố cục **bất đối xứng** (grid 0.95fr/1.05fr) thay vì căn giữa mọi thứ.
- Bo góc rộng: card `rounded-2xl`, ảnh lớn `rounded-3xl`.

## Chất liệu (art-direction)
- **Grain**: overlay SVG noise cố định toàn trang (`Grain.tsx`), opacity ~0.055, `mix-blend-overlay`.
- **Ảnh**: LUÔN phủ `cine-overlay` / `cine-overlay-soft` (gradient charcoal) + `warm-glow` (radial đỏ/vàng) để đồng bộ nguồn ảnh hỗn hợp thành một set điện ảnh.
- Vignette ấm ở hero.

## Motion (Framer Motion)
| Hiệu ứng | Nơi dùng |
|---|---|
| Parallax (`useScroll`+`useTransform`) | Ảnh nền Hero |
| Scroll-reveal (fade + rise) | `Reveal.tsx` — hầu hết section |
| Sticky-scroll pinned | `Signature.tsx` — 3 bước nấu |
| Count-up khi vào view | `StatBar.tsx` (`CountUp.tsx`) |
| Marquee vô tận | dải chữ Nhật dưới Hero |
| Rotating words | tagline Hero |
| Accordion height | FAQ |
- Easing chuẩn: `[0.22, 1, 0.36, 1]`. Tôn trọng `prefers-reduced-motion` (tắt trong `globals.css`).

## Component nút
- `.btn` + `.btn-primary` (đỏ, shadow đỏ, hover nhấc lên) / `.btn-ghost` (viền vàng mờ).

## i18n
- Mọi chữ hiển thị nằm trong `messages/{vi,en,ja}.json` — **không hardcode text trong component**.
- Dữ liệu không dịch (giá, ảnh, id) nằm trong `src/data/*`.
- Thêm ngôn ngữ: thêm code vào `src/i18n/routing.ts` + file `messages/<locale>.json`.

## Nguyên tắc chung
1. Đẹp có chủ đích > nhồi hiệu ứng.
2. Accent tiết chế, tối làm chủ đạo.
3. Ảnh luôn được art-direct bằng overlay để cinematic & đồng bộ.
4. Mobile-first, có sticky CTA (Gọi + Chỉ đường) ở đáy.
