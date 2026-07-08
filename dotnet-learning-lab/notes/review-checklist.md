# Review Checklist — Tự review code .NET

> Dùng checklist này **trước khi** gửi AI review, và dùng lại khi AI review xong để đối chiếu. Không phải mục nào cũng áp dụng cho mọi bài — bỏ qua mục chưa học đến.

## Kiến trúc & phân tầng

- [ ] Controller có quá nhiều logic không? (controller chỉ nên: nhận request → gọi service → trả response)
- [ ] Service có xử lý đúng nghiệp vụ không? (đối chiếu với quy tắc tính tiền đã định nghĩa)
- [ ] Có tách DTO và Entity không? (không trả Entity trực tiếp ra API)
- [ ] Code có nằm đúng project/tầng không? (Domain không biết Infrastructure)

## Đúng đắn & an toàn

- [ ] Có validate input chưa? (cả format lẫn nghiệp vụ: khách hàng tồn tại? số lượng > 0?)
- [ ] Có xử lý exception chưa? (không nuốt lỗi, không lộ stack trace ra client)
- [ ] Có xử lý null/not-found chưa? (`FirstOrDefaultAsync` xong có kiểm tra null không)
- [ ] Có dùng async/await đúng không? (không `.Result`, không `async void`, async từ controller xuống tận DB)

## Hiệu năng & dữ liệu

- [ ] Có query DB quá nhiều lần không? (query trong vòng lặp = red flag; cân nhắc Include/gộp query)
- [ ] Đọc-để-hiển-thị có dùng `AsNoTracking` không?
- [ ] Tiền tệ có dùng `decimal` và làm tròn nhất quán không?

## Cấu hình & vận hành

- [ ] Có hard-code cấu hình không? (connection string, secret, tỷ lệ thuế/phí → appsettings + Options Pattern)
- [ ] Có log lỗi quan trọng chưa? (log đủ để debug, không log rác, không log dữ liệu nhạy cảm)

## Test

- [ ] Có viết test cho business logic quan trọng không? (tối thiểu: phần tính tiền hóa đơn)
- [ ] Test có case biên không, hay chỉ happy path?

## Sau cùng

- [ ] `dotnet build` không warning mới?
- [ ] `dotnet test` xanh?
- [ ] Tên biến/method rõ nghĩa, người khác đọc hiểu được không cần hỏi?
