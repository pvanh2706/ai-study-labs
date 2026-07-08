# Roadmap học Tailwind CSS

> 5 giai đoạn, mỗi giai đoạn có một trang thực hành riêng trong `src/pages/`. Học tuần tự — bài sau dùng kỹ năng của bài trước.
>
> Nguyên tắc: **gõ class bằng tay**, mở Tailwind docs song song, mỗi bài xong thì AI review rồi mới sang bài mới.

## Tổng quan

| # | Giai đoạn | Trang thực hành | Bài tập chính | Thời gian gợi ý | Trạng thái |
| --- | --- | --- | --- | --- | --- |
| 1 | Tailwind Basic | `TailwindBasicPage.vue` | Customer Card | 2–3 ngày | ⬜ |
| 2 | Layout | `LayoutPracticePage.vue` | Admin layout | 3–4 ngày | ⬜ |
| 3 | Components | `ComponentsPracticePage.vue` | BaseButton + bộ Base | 3–5 ngày | ⬜ |
| 4 | Responsive | `ResponsivePracticePage.vue` | Customer List table/card | 3–4 ngày | ⬜ |
| 5 | Mini Dashboard | `DashboardPracticePage.vue` | Customer Management UI | 5–7 ngày | ⬜ |

---

## Giai đoạn 1: Tailwind Basic

**Mục tiêu:**

- Hiểu Tailwind CSS là gì, utility-first CSS khác gì cách viết CSS truyền thống.
- Dùng thành thạo các nhóm class cơ bản — nền tảng của mọi bài sau.

**Nội dung:**

- Spacing: `p-*`, `m-*`, `gap-*` (và hệ thống scale của Tailwind)
- Sizing: `w-*`, `h-*`, `max-w-*`, `min-h-*`
- Color, background: `text-*`, `bg-*` (bảng màu + shade 50→950)
- Typography: `text-sm/base/lg`, `font-medium/semibold/bold`, `leading-*`, `tracking-*`
- Border: `border`, `border-*`
- Rounded: `rounded-*`
- Shadow: `shadow-*`
- State: `hover:`, `focus:`
- Transition cơ bản: `transition`, `duration-*`

**Bài tập chính:** dựng **Customer Card** (avatar giả, tên, email, badge trạng thái active/inactive, button View Detail, hover effect) — chi tiết trong [01-tailwind-basic.md](01-tailwind-basic.md).

---

## Giai đoạn 2: Layout

**Mục tiêu:** Dựng layout thực tế bằng flex/grid — kỹ năng quyết định tốc độ dựng UI.

**Nội dung:**

- Flex: `flex`, `items-*`, `justify-*`, `flex-1`, `shrink-0`
- Grid: `grid`, `grid-cols-*`, `col-span-*`
- Container và căn giữa nội dung: `mx-auto`, `max-w-*`
- Sidebar layout (sidebar cố định + content co giãn)
- Header layout (logo trái, action phải)
- Card layout, card grid
- Form layout (label + input + error xếp dọc, 2 cột khi rộng)
- Table layout cơ bản

**Bài tập chính:** dựng **admin layout** (sidebar trái, header trên, main content, khu thống kê dạng card, khu danh sách customer) — implement vào `src/components/layout/` — chi tiết trong [02-layout.md](02-layout.md).

---

## Giai đoạn 3: Components

**Mục tiêu:** Tạo base component dùng lại — và học cách quản lý class Tailwind trong component Vue cho dễ đọc.

**Nội dung:**

- Base component là gì, vì sao cần
- Props `variant`, `size`
- `disabled` state, `loading` state
- Slot cho nội dung
- Dynamic class với `:class`
- Computed class — khi class phụ thuộc logic
- Giữ class dễ đọc: nhóm class theo chức năng, tách map variant ra ngoài

**Bài tập chính:** tạo **BaseButton.vue** (variant: primary/secondary/danger/ghost; size: sm/md/lg; loading; disabled; slot) rồi lần lượt BaseInput, BaseCard, BaseBadge, BaseModal — chi tiết trong [03-components.md](03-components.md).

---

## Giai đoạn 4: Responsive

**Mục tiêu:** Làm UI responsive theo tư duy **mobile-first** của Tailwind.

**Nội dung:**

- Breakpoint: `sm`, `md`, `lg`, `xl`, `2xl` — hiểu "không prefix = mobile"
- Responsive flex/grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- Responsive spacing
- Responsive sidebar (ẩn trên mobile, hiện trên desktop)
- Pattern kinh điển: **table trên desktop / card trên mobile**
- Ẩn hiện theo màn hình: `hidden md:block`, `md:hidden`

**Bài tập chính:** **Customer List responsive** — desktop dạng table, mobile dạng card, search/filter không vỡ layout — chi tiết trong [04-responsive.md](04-responsive.md).

---

## Giai đoạn 5: Mini Dashboard

**Mục tiêu:** Tổng hợp toàn bộ kiến thức Tailwind vào một UI thực tế hoàn chỉnh.

**Bài tập chính:** **Customer Management Dashboard** gồm:

- Sidebar + header (từ Bài 02)
- Customer list (table/card responsive từ Bài 04)
- Search + filter theo status
- Modal thêm/sửa (BaseModal từ Bài 03)
- Confirm delete
- Empty state / loading state / error state — **giả lập bằng `ref` trong Vue**, không cần API

Chi tiết trong [05-mini-dashboard.md](05-mini-dashboard.md).

**Điều kiện hoàn thành project:** dashboard chạy được, responsive ổn, AI review toàn bộ và tôi đã sửa, `notes/ui-patterns.md` đã được điền đầy đủ pattern của riêng tôi.

---

## Nguyên tắc học

1. Mỗi bài: đọc docs → gõ lại ví dụ → làm bài tập Mức 1 + 2 (Mức 3 tùy chọn) → AI review → sửa → ghi chú → commit.
2. Không copy class từ AI/mẫu có sẵn mà không hiểu từng class.
3. Gặp lỗi/nhầm lẫn đáng nhớ → ghi vào `notes/mistakes.md`.
4. Phát hiện pattern hay → ghi vào `notes/ui-patterns.md` (tài sản quý nhất của project này).
