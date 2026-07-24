# 🚀 Deploy lên Vercel — 豚足のかどや

Dự án Next.js này chạy trên Vercel **không cần cấu hình gì thêm** (không có biến môi trường, ảnh để local trong `/public`, next-intl middleware chạy sẵn trên Vercel).

Có 2 cách. **Cách A (Vercel CLI)** nhanh nhất, không cần GitHub. **Cách B (GitHub)** phù hợp khi muốn tự động deploy mỗi lần sửa code.

---

## ✅ Trước khi deploy — kiểm tra build local
```powershell
cd "c:\Users\BA HUNG\Desktop\vibe-code\cong ty"
npm install
npm run build
```
Nếu hiện `✓ Compiled successfully` là sẵn sàng.

---

## Cách A — Vercel CLI (nhanh nhất, ~3 phút)

**1. Cài Vercel CLI (chỉ làm 1 lần):**
```powershell
npm install -g vercel
```

**2. Đăng nhập** (mở trình duyệt xác thực — dùng email/GitHub/Google):
```powershell
vercel login
```

**3. Deploy bản thử (preview):** đứng trong thư mục dự án rồi chạy:
```powershell
cd "c:\Users\BA HUNG\Desktop\vibe-code\cong ty"
vercel
```
Trả lời các câu hỏi:
- `Set up and deploy?` → **Y**
- `Which scope?` → chọn tài khoản của bạn
- `Link to existing project?` → **N**
- `Project name?` → gõ tên (vd `tonsoku-kadoya`) hoặc Enter
- `In which directory is your code?` → **./** (Enter)
- Framework tự nhận **Next.js** → Enter hết
→ Xong sẽ cho 1 link preview dạng `https://tonsoku-kadoya-xxxx.vercel.app`

**4. Deploy bản chính thức (production):**
```powershell
vercel --prod
```
→ Cho link production cuối cùng. Xong! 🎉

> Lần sau muốn cập nhật: sửa code → chạy lại `vercel --prod`.

---

## Cách B — GitHub + Vercel Dashboard (tự động deploy)

**1. Tạo git repo RIÊNG cho thư mục dự án** (vì thư mục cha đang là git repo khác):
```powershell
cd "c:\Users\BA HUNG\Desktop\vibe-code\cong ty"
git init
git add .
git commit -m "Landing page 豚足のかどや"
```

**2. Tạo repo trên GitHub** (github.com → New repository → KHÔNG tick "Add README"), rồi:
```powershell
git remote add origin https://github.com/<tên-bạn>/<tên-repo>.git
git branch -M main
git push -u origin main
```

**3. Import vào Vercel:**
- Vào [vercel.com](https://vercel.com) → **Add New… → Project**
- Chọn repo vừa push → **Import**
- Vercel tự nhận **Next.js** (Build Command `next build`, Output tự động) → bấm **Deploy**
- Đợi ~1–2 phút → có link `*.vercel.app`

**4. Từ nay:** mỗi lần `git push` lên `main`, Vercel **tự build & deploy lại**.

---

## 🌐 Thêm tên miền riêng (tuỳ chọn)
Vercel Dashboard → chọn project → **Settings → Domains → Add** → nhập tên miền của bạn → làm theo hướng dẫn trỏ DNS (A record / CNAME). SSL (https) Vercel tự cấp miễn phí.

---

## ⚙️ Ghi chú kỹ thuật
- **Framework Preset:** Next.js (Vercel tự nhận)
- **Build Command:** `next build` — **Output:** để mặc định
- **Environment Variables:** KHÔNG cần
- **Ảnh:** đặt local trong `/public/img` → next/image tối ưu tự động trên Vercel
- **Đa ngôn ngữ:** `/` tự chuyển sang `/vi`; đổi ngôn ngữ qua `/en`, `/ja` (middleware next-intl chạy trên Vercel Edge)
- **SĐT** trong `src/data/site.ts` đang là placeholder — nhớ thay số thật trước khi phát hành công khai.
- Đây là **bản DEMO học tập**, không phải trang chính thức của quán (đã ghi ở footer).
