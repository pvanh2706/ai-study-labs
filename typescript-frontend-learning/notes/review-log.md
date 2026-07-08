# Review Log

> Lưu kết quả mỗi lần AI review. Review trong repo này tập trung vào **chất lượng type**: đủ rõ chưa, có `any` thừa không, có over-engineering không.
>
> Quy trình: tôi code xong → gửi AI review → AI điền entry theo template → tôi sửa → tick checklist → commit.

---

## Template (AI review theo format này)

## Review: <bài học / bài tập>

## Ngày:

## Bài học:

## File đã review:

## Nhận xét tổng quan:

## Điểm tốt:

## Vấn đề cần sửa:

(Đánh số theo mức độ quan trọng. Mỗi vấn đề: file/dòng, vấn đề gì, VÌ SAO TypeScript báo lỗi/vì sao nên đổi)

## TypeScript review:

### Type đã đủ rõ chưa?

### Có dùng any không cần thiết không?

### Có type nào quá phức tạp không?

### Có xử lý null/undefined chưa?

### Có generic nào dùng đúng chưa?

### Có thể tách type ra file riêng không?

## Gợi ý refactor:

## Checklist sau review:

- [ ] Đã sửa lỗi logic
- [ ] Đã sửa lỗi type
- [ ] Đã bỏ any không cần thiết
- [ ] Đã xử lý null/undefined
- [ ] Đã tách type nếu cần
- [ ] Đã commit sau khi sửa

---

<!-- Entry review mới bên dưới dòng này, mới nhất ở trên cùng -->
