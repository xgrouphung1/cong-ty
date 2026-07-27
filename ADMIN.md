# 🔐 Trang quản trị nội dung — 豚足のかどや

Bạn giờ có một trang admin để tự sửa nội dung website mà **không cần đụng vào code**.

- Địa chỉ: **http://localhost:3000/admin**
- Mật khẩu mặc định: **`kadoya-admin`** (đổi ở file `.env.local` → `ADMIN_PASSWORD`)

---

## 🧭 Cách hoạt động (đọc kỹ phần này)

Website của bạn là trang **tĩnh** deploy trên Vercel. Vercel **không cho ghi file** khi chạy production, nên trang admin **chỉ dùng được khi bạn chạy website trên máy của mình**. Quy trình đúng là:

```
1. Chạy web trên máy   →   npm run dev
2. Vào /admin, sửa nội dung, bấm "Lưu thay đổi"
3. Kiểm tra tại localhost:3000/vi
4. Deploy lại lên Vercel   →   vercel --prod   (hoặc git push)
```

> Nội dung được lưu vào các file trong thư mục `content/` và `messages/`. Sau khi deploy, khách vào web sẽ thấy nội dung mới.

---

## ▶️ Các bước cụ thể

### 1. Mở website trên máy
```powershell
cd "c:\Users\BA HUNG\Desktop\vibe-code\cong ty"
npm run dev
```
Mở trình duyệt: **http://localhost:3000/admin**

### 2. Đăng nhập
Nhập mật khẩu (mặc định `kadoya-admin`).

### 3. Sửa nội dung
Giao diện gồm **thanh menu bên trái (sidebar)** với 6 mục:

| Mục | Sửa được gì |
|-----|-------------|
| 🏠 **Tổng quan** | Thống kê nội dung, độ hoàn thiện bản dịch 3 thứ tiếng, xuất toàn bộ dữ liệu JSON |
| 🍽️ **Thực đơn** | Bảng món ăn: tìm kiếm, lọc danh mục, sắp thứ tự ↑↓, sửa giá ngay trên bảng, bật/tắt "bán chạy"/"miễn phí", bấm tên món để sửa chi tiết (đủ 3 ngôn ngữ), xuất CSV |
| 📝 **Nội dung chữ** | TOÀN BỘ chữ trên web (tiêu đề, câu chuyện, FAQ, luật quán, footer, SEO…) dạng bảng 3 cột VI/EN/JA cạnh nhau, tìm kiếm, lọc theo nhóm, ô nền vàng = bản dịch còn trống |
| 🖼️ **Hình ảnh** | Thêm/xoá ảnh "Không gian", tải ảnh từ máy, sắp thứ tự, ảnh cao/thường, mô tả ảnh |
| ⭐ **Đánh giá** | Bảng review: tên khách, số sao, nguồn, nội dung — sửa trực tiếp trên bảng |
| 📍 **Thông tin quán** | SĐT (kèm nút tự tạo link gọi), Google Maps (có xem trước bản đồ), giờ mở cửa, địa chỉ, Wolt, Hotpepper, Instagram, toạ độ |

**Ngôn ngữ chữ:** Trên thanh trên cùng có nút 🇻🇳/🇬🇧/🇯🇵 — các ô chữ (tên món, mô tả, đánh giá…) đổi theo ngôn ngữ đang chọn; nhớ điền đủ 3 thứ tiếng. Riêng mục **Nội dung chữ** hiện cả 3 cột cùng lúc. Giá, ảnh, SĐT… dùng chung mọi ngôn ngữ.

**Tải ảnh:** Trong ô ảnh, bấm "⬆ Tải ảnh từ máy" — ảnh tự lưu vào `public/img/` và điền đường dẫn giúp bạn.

### 4. Lưu
Bấm nút **💾 Lưu** trên thanh trên cùng (hoặc nhấn **Ctrl+S**). Thấy thông báo xanh "✓ Đã lưu!" là xong. Tải lại `localhost:3000/vi` để xem. Nếu quên lưu mà đóng trang, trình duyệt sẽ cảnh báo.

### 5. Đưa lên mạng (deploy)
Khi ưng ý rồi:
```powershell
vercel --prod
```
Hoặc nếu bạn dùng GitHub: `git add . && git commit -m "Cập nhật nội dung" && git push`

---

## 🔑 Đổi mật khẩu
Mở file `.env.local` ở thư mục dự án, sửa dòng:
```
ADMIN_PASSWORD=mat-khau-moi-cua-ban
```
Lưu lại rồi khởi động lại `npm run dev`. (File `.env.local` không bao giờ bị đẩy lên git/Vercel nên an toàn.)

---

## ❓ Câu hỏi thường gặp

**Sửa trên trang web thật (Vercel) được không?**
Không. Trang `/admin` trên bản Vercel sẽ báo lỗi "hệ thống chỉ đọc" khi lưu. Luôn sửa trên máy rồi deploy lại.

**Sửa xong không thấy đổi trên web thật?**
Bạn chưa deploy lại. Chạy `vercel --prod` (hoặc `git push`) sau khi lưu.

**Lỡ tay sửa sai muốn khôi phục?**
Nội dung nằm trong `content/*.json` và `messages/*.json`. Nếu dùng git: `git checkout content messages` để quay lại bản gần nhất đã commit.

**Có nên bật trang /admin trên Vercel công khai không?**
Trang có mật khẩu bảo vệ và không ghi được file trên Vercel, nên vô hại. Nhưng nếu muốn chắc chắn, bạn có thể xoá thư mục `src/app/admin` và `src/app/api/admin` trước khi deploy — bản trên mạng sẽ không có trang admin, còn bạn vẫn sửa được ở nhánh/máy local.
