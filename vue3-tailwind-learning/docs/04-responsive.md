# Bài 04: Responsive

> Trang thực hành: `src/pages/ResponsivePracticePage.vue`
>
> ⚠️ Đây là khung bài học. Mentor (AI) sẽ điền chi tiết khi bạn bắt đầu học bài này.

## 1. Mục tiêu

- Hiểu tư duy mobile-first của Tailwind: class không prefix áp dụng cho mọi màn hình, prefix `md:`/`lg:` chỉ ghi đè từ breakpoint đó trở lên.
- Làm được UI đổi bố cục theo màn hình: grid đổi số cột, table ↔ card, ẩn/hiện phần tử.

## 2. Vấn đề thực tế

(mentor sẽ điền: media query CSS thường vs responsive prefix Tailwind)

## 3. Kiến thức cần nắm

- Breakpoint: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px), `2xl` (1536px)
- Mobile-first: viết cho mobile trước, thêm prefix cho màn lớn
- Responsive grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- Responsive flex: `flex-col md:flex-row`
- Responsive spacing: `p-4 lg:p-8`
- Responsive sidebar: ẩn mobile, hiện desktop
- Pattern table desktop / card mobile: `hidden md:block` + `md:hidden`
- Test responsive bằng DevTools device toolbar

## 4. Ví dụ nhỏ

(mentor sẽ đưa ví dụ khi bắt đầu bài học)

## 5. Bài tập thực hành

### Mức 1: Cơ bản

(mentor sẽ giao — grid đổi cột, flex đổi hướng theo breakpoint)

### Mức 2: Thực tế hơn — Bài tập chính: Customer List responsive

Trong `ResponsivePracticePage.vue` (dùng data `src/data/customers.ts`):

- Desktop (≥ md): hiển thị dạng **table** (cột: tên, email, company, status, action).
- Mobile (< md): hiển thị dạng **card** (mỗi customer một card).
- Thanh search + filter phía trên, responsive (xếp dọc trên mobile, hàng ngang trên desktop) — chỉ cần UI, chưa cần logic lọc.
- Button không bị vỡ layout ở mọi kích thước.
- Nội dung vẫn dễ đọc trên mobile (font, spacing hợp lý).

### Mức 3: Nâng cao (tùy chọn)

(mentor sẽ giao sau khi Mức 2 được review)

## 6. Checklist hoàn thành

- [ ] Tôi giải thích được mobile-first bằng lời của mình
- [ ] Table hiện trên desktop, card hiện trên mobile — chuyển mượt khi kéo resize
- [ ] Search/filter không vỡ ở mọi breakpoint
- [ ] Đã test bằng DevTools ở ít nhất 3 kích thước
- [ ] AI đã review và tôi đã sửa
- [ ] Đã commit

## 7. Câu hỏi tự kiểm tra

(mentor sẽ tạo khi bắt đầu bài học)

## 8. Lỗi dễ gặp

(mentor sẽ điền — ví dụ: hiểu ngược `md:` thành "chỉ áp dụng cho md"...)

## 9. Ghi chú sau khi học

- Điều tôi đã hiểu:
- Điều tôi còn nhầm:
- Pattern responsive đáng ghi vào `notes/ui-patterns.md`:
