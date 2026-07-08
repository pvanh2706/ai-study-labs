# Bài 02: Layout

> Trang thực hành: `src/pages/LayoutPracticePage.vue` + implement `src/components/layout/`
>
> ⚠️ Đây là khung bài học. Mentor (AI) sẽ điền chi tiết khi bạn bắt đầu học bài này.

## 1. Mục tiêu

- Dùng thành thạo flex và grid trong Tailwind.
- Dựng được layout admin thực tế: sidebar + header + main content.
- Biết chọn flex hay grid cho từng tình huống.

## 2. Vấn đề thực tế

(mentor sẽ điền: layout admin bằng CSS thường cần bao nhiêu CSS, Tailwind rút gọn thế nào)

## 3. Kiến thức cần nắm

- Flex: `flex`, `flex-col`, `items-*`, `justify-*`, `flex-1`, `shrink-0`
- Grid: `grid`, `grid-cols-*`, `col-span-*`, `gap-*`
- Container: `mx-auto`, `max-w-*`
- Sidebar layout: sidebar cố định chiều rộng + content chiếm phần còn lại
- Header layout: logo trái, action phải (`justify-between`)
- Card layout và card grid
- Form layout: label/input/error, 1 cột → 2 cột
- Table layout cơ bản

## 4. Ví dụ nhỏ

(mentor sẽ đưa ví dụ khi bắt đầu bài học)

## 5. Bài tập thực hành

### Mức 1: Cơ bản

(mentor sẽ giao — các bài flex/grid nhỏ độc lập)

### Mức 2: Thực tế hơn — Bài tập chính: Admin Layout

Implement `AppLayout.vue`, `AppSidebar.vue`, `AppHeader.vue` trong `src/components/layout/` và dùng chúng trong `LayoutPracticePage.vue`:

- Sidebar bên trái (danh sách menu giả).
- Header phía trên (tiêu đề trang + avatar user giả).
- Main content chiếm phần còn lại.
- Trong main content: khu vực thống kê dạng card (4 card: tổng customer, active, inactive, mới trong tháng).
- Khu vực danh sách customer (dùng lại Customer Card từ Bài 01 hoặc dạng list đơn giản).

### Mức 3: Nâng cao (tùy chọn)

(mentor sẽ giao sau khi Mức 2 được review)

## 6. Checklist hoàn thành

- [ ] Tôi phân biệt được khi nào dùng flex, khi nào dùng grid
- [ ] Admin layout hoàn chỉnh: sidebar + header + main
- [ ] Card grid thống kê hiển thị đúng
- [ ] Tôi giải thích được cấu trúc layout bằng lời
- [ ] AI đã review và tôi đã sửa
- [ ] Đã commit

## 7. Câu hỏi tự kiểm tra

(mentor sẽ tạo khi bắt đầu bài học)

## 8. Lỗi dễ gặp

(mentor sẽ điền — ví dụ: quên `min-h-screen`, sidebar bị co khi content dài...)

## 9. Ghi chú sau khi học

- Điều tôi đã hiểu:
- Điều tôi còn nhầm:
- Pattern layout đáng ghi vào `notes/ui-patterns.md`:
