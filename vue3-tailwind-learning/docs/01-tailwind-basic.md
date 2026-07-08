# Bài 01: Tailwind Basic

> Trang thực hành: `src/pages/TailwindBasicPage.vue`
>
> ⚠️ Đây là khung bài học. Mentor (AI) sẽ điền chi tiết mục 2, 3, 4, 7, 8 và bài tập Mức 1/Mức 3 khi bạn bắt đầu học bài này.

## 1. Mục tiêu

- Hiểu utility-first CSS là gì, khác gì cách viết CSS truyền thống.
- Dùng được các nhóm class: spacing, sizing, color, typography, border, rounded, shadow.
- Dùng được state `hover:`, `focus:` và transition cơ bản.
- Dựng được Customer Card đầu tiên hoàn toàn bằng utility class.

## 2. Vấn đề thực tế

(mentor sẽ điền: cùng một Customer Card — CSS thường viết thế nào, Tailwind viết thế nào, so sánh ưu nhược)

## 3. Kiến thức cần nắm

- Utility-first: mỗi class làm đúng một việc
- Spacing: `p-*`, `px-*`, `py-*`, `m-*`, `gap-*` + hệ thống scale
- Sizing: `w-*`, `h-*`, `max-w-*`, `min-h-*`
- Color: `text-*`, `bg-*` + shade 50→950
- Typography: `text-sm/base/lg/xl`, `font-medium/semibold/bold`, `leading-*`
- Border: `border`, `border-gray-200`...
- Rounded: `rounded`, `rounded-lg`, `rounded-full`
- Shadow: `shadow-sm`, `shadow`, `shadow-md`
- State: `hover:`, `focus:`
- Transition: `transition`, `duration-*`

## 4. Ví dụ nhỏ

(mentor sẽ đưa 2–3 ví dụ ngắn khi bắt đầu bài học)

## 5. Bài tập thực hành

### Mức 1: Cơ bản

(mentor sẽ giao — các bài khởi động nhỏ với spacing/color/typography)

### Mức 2: Thực tế hơn — Bài tập chính: Customer Card

Dựng **CustomerCard** trong `TailwindBasicPage.vue` (dùng data từ `src/data/customers.ts`):

- Hiển thị avatar giả (vòng tròn chứa chữ cái đầu của tên).
- Hiển thị tên.
- Hiển thị email.
- Hiển thị trạng thái active/inactive (màu khác nhau).
- Có button "View Detail" (chưa cần xử lý click).
- Có hover effect trên card.
- Border, shadow, spacing hợp lý và nhất quán.

### Mức 3: Nâng cao (tùy chọn)

(mentor sẽ giao sau khi Mức 2 được review)

## 6. Checklist hoàn thành

- [ ] Tôi giải thích được utility-first là gì
- [ ] Tôi gõ được class spacing/color/typography không cần tra liên tục
- [ ] Customer Card hoàn thành, có hover effect
- [ ] Tôi giải thích được từng class trong card của mình
- [ ] AI đã review và tôi đã sửa
- [ ] Đã commit

## 7. Câu hỏi tự kiểm tra

(mentor sẽ tạo 3–5 câu khi bắt đầu bài học)

## 8. Lỗi dễ gặp

(mentor sẽ điền — ví dụ: nhầm `p` và `m`, quên `flex` khi dùng `items-center`...)

## 9. Ghi chú sau khi học

- Điều tôi đã hiểu:
- Điều tôi còn nhầm:
- Class tôi hay quên:
- Pattern đáng ghi vào `notes/ui-patterns.md`:
