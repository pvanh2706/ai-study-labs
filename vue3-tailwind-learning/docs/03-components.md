# Bài 03: Components

> Trang thực hành: `src/pages/ComponentsPracticePage.vue` + implement `src/components/base/`
>
> ⚠️ Đây là khung bài học. Mentor (AI) sẽ điền chi tiết khi bạn bắt đầu học bài này.

## 1. Mục tiêu

- Tạo base component tái sử dụng với Tailwind.
- Quản lý class theo variant/size mà vẫn dễ đọc.
- Biết khi nào dùng class trực tiếp, khi nào dùng computed class, khi nào tách component.

## 2. Vấn đề thực tế

(mentor sẽ điền: button lặp lại 20 chỗ với class dài — copy class hay tách component? Trade-off là gì?)

## 3. Kiến thức cần nắm

- Base component: vì sao cần, đặt tên prefix `Base`
- Props `variant` / `size` với union type
- `disabled` state (`disabled:` prefix + attribute)
- `loading` state (spinner + chặn click)
- Slot cho nội dung
- Dynamic class với `:class` (array/object syntax)
- Computed class: tách map variant→class ra ngoài template
- Kỹ thuật giữ class dễ đọc khi component nhiều biến thể

## 4. Ví dụ nhỏ

(mentor sẽ đưa ví dụ khi bắt đầu bài học)

## 5. Bài tập thực hành

### Mức 1: Cơ bản

(mentor sẽ giao — ví dụ BaseBadge trước vì đơn giản nhất)

### Mức 2: Thực tế hơn — Bài tập chính: BaseButton

Implement `src/components/base/BaseButton.vue`:

- Props `variant`: `primary` | `secondary` | `danger` | `ghost`.
- Props `size`: `sm` | `md` | `lg`.
- Props `loading`: hiện spinner, không click được.
- Props `disabled`: mờ đi, không click được.
- Slot cho nội dung button.
- Class dễ đọc — tách map variant/size ra computed hoặc object, không nhét tất cả vào template.
- Trang demo trong `ComponentsPracticePage.vue`: hiển thị đủ mọi tổ hợp variant × size + trạng thái loading/disabled.

Sau khi BaseButton được review: lần lượt làm `BaseInput`, `BaseCard`, `BaseBadge`, `BaseModal`.

### Mức 3: Nâng cao (tùy chọn)

(mentor sẽ giao sau khi Mức 2 được review)

## 6. Checklist hoàn thành

- [ ] BaseButton đủ variant/size/loading/disabled
- [ ] Class trong component dễ đọc, có cấu trúc
- [ ] BaseInput, BaseCard, BaseBadge, BaseModal hoàn thành
- [ ] Trang demo hiển thị đủ các trạng thái
- [ ] Tôi giải thích được khi nào tách component vs viết class trực tiếp
- [ ] AI đã review và tôi đã sửa
- [ ] Đã commit (mỗi component một commit)

## 7. Câu hỏi tự kiểm tra

(mentor sẽ tạo khi bắt đầu bài học)

## 8. Lỗi dễ gặp

(mentor sẽ điền — ví dụ: nối chuỗi class động khiến Tailwind không nhận diện được class...)

## 9. Ghi chú sau khi học

- Điều tôi đã hiểu:
- Điều tôi còn nhầm:
- Pattern component đáng ghi vào `notes/ui-patterns.md`:
