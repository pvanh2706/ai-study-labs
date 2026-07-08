# Bài 05: Mini Dashboard

> Trang thực hành: `src/pages/DashboardPracticePage.vue`
>
> ⚠️ Đây là khung bài học. Mentor (AI) sẽ điền chi tiết khi bạn bắt đầu học bài này. Bài này là bài tổng hợp — chỉ bắt đầu khi đã xong Bài 01–04.

## 1. Mục tiêu

- Tổng hợp toàn bộ kiến thức Tailwind (basic, layout, component, responsive) vào một UI thực tế hoàn chỉnh.
- Luyện tư duy dựng một màn hình quản trị từ đầu đến cuối.

## 2. Vấn đề thực tế

(mentor sẽ điền: nhận yêu cầu "làm màn quản lý customer" — bóc tách UI thành layout/component/state như thế nào)

## 3. Kiến thức cần nắm

Không có kiến thức Tailwind mới — bài này dùng lại tất cả:

- Layout admin (Bài 02) — dùng `AppLayout`, `AppSidebar`, `AppHeader`
- Base components (Bài 03) — `BaseButton`, `BaseInput`, `BaseBadge`, `BaseModal`, `BaseCard`
- Responsive table/card (Bài 04)
- Kỹ năng mới duy nhất: **giả lập UI state** (loading/empty/error) bằng `ref` trong Vue để dựng đủ các trạng thái màn hình

## 4. Ví dụ nhỏ

(mentor sẽ đưa gợi ý cách giả lập state khi bắt đầu bài học)

## 5. Bài tập thực hành

### Mức 1: Cơ bản

(mentor sẽ giao — dựng khung dashboard tĩnh trước)

### Mức 2: Thực tế hơn — Bài tập chính: Customer Management Dashboard

Trong `DashboardPracticePage.vue`:

- Sidebar + header (dùng layout components).
- Customer list: table desktop / card mobile.
- Search theo tên/email (lọc trên mock data).
- Filter theo status (all / active / inactive).
- Modal thêm/sửa customer (dùng `BaseModal` — chỉ cần UI form, lưu vào mảng local).
- Confirm delete (modal xác nhận trước khi xóa khỏi mảng).
- Empty state (khi filter không có kết quả).
- Loading state giả lập (toggle bằng button dev hoặc `setTimeout`).
- Error state giả lập (toggle tương tự).
- Responsive tương đối tốt ở mobile/tablet/desktop.

### Mức 3: Nâng cao (tùy chọn)

(mentor sẽ giao sau khi Mức 2 được review)

## 6. Checklist hoàn thành

- [ ] Dashboard đầy đủ chức năng UI như yêu cầu Mức 2
- [ ] Cả 4 trạng thái hiển thị được: có data / empty / loading / error
- [ ] Responsive ổn ở 3 kích thước màn hình
- [ ] Class nhất quán với các pattern đã ghi trong `notes/ui-patterns.md`
- [ ] AI đã review toàn bộ và tôi đã sửa
- [ ] Đã commit theo từng phần (layout → list → modal → states)

## 7. Câu hỏi tự kiểm tra

(mentor sẽ tạo khi bắt đầu bài học)

## 8. Lỗi dễ gặp

(mentor sẽ điền khi bắt đầu bài học)

## 9. Ghi chú sau khi học

- Điều tôi đã hiểu:
- Điều tôi còn nhầm:
- Điều tôi sẽ làm khác nếu dựng lại từ đầu:
- Tổng kết pattern cuối cùng cho `notes/ui-patterns.md`:
