# Glossary — Thuật ngữ .NET

> Từ điển cá nhân, giải thích bằng ngôn ngữ đời thường. Bổ sung dần trong quá trình học — mỗi lần gặp thuật ngữ mới, thêm vào đây bằng lời của mình.

| Thuật ngữ | Giải thích ngắn |
| --- | --- |
| Solution (.sln) | "Cái hộp" chứa nhiều project liên quan, để build/quản lý cùng nhau. |
| Project (.csproj) | Một đơn vị code biên dịch được: API, class library, hoặc test. |
| Entity | Class đại diện cho một bảng trong database (Customer, Invoice...). |
| DTO | Data Transfer Object — class chỉ để nhận/trả dữ liệu qua API, tách khỏi Entity. |
| Controller | Nơi tiếp nhận HTTP request và trả response — "lễ tân" của API. |
| Service Layer | Tầng chứa nghiệp vụ (tính tiền, kiểm tra quy tắc) — tách khỏi controller. |
| Repository | Tầng đóng gói thao tác dữ liệu — dùng ở mức vừa phải, không phải lúc nào cũng cần. |
| DI (Dependency Injection) | Cơ chế "được phát" dependency thay vì tự `new` — giúp thay thế/test dễ dàng. |
| Lifetime (Transient/Scoped/Singleton) | Thời gian sống của object do DI container tạo: mỗi lần/mỗi request/cả app. |
| Options Pattern | Cách đọc cấu hình từ appsettings.json thành class có type. |
| Middleware | Các "trạm" mà request đi qua trước khi tới controller (auth, log, xử lý lỗi...). |
| DbContext | "Cổng" làm việc với database của EF Core — quản lý kết nối, tracking, save. |
| Migration | Bản ghi thay đổi cấu trúc database, sinh từ code, chạy được nhiều môi trường. |
| Tracking | EF Core theo dõi entity đã lấy ra để biết cái gì thay đổi khi SaveChanges. |
| JWT | JSON Web Token — "thẻ ra vào" tự chứa thông tin user, server không cần lưu session. |
| Claim | Một mẩu thông tin trong token: user id, tên, role... |
| Authentication | Xác thực: "anh là ai?" — sai thì 401. |
| Authorization | Phân quyền: "anh được làm gì?" — sai thì 403. |
| Background Service | Code chạy nền độc lập với request (xử lý hóa đơn pending, gửi mail...). |
| Unit Test | Test tự động cho một đơn vị logic nhỏ, chạy nhanh, không cần DB thật. |
| App Pool (IIS) | "Tiến trình" IIS dùng để chạy app — mỗi site nên có App Pool riêng. |

<!-- Bổ sung thuật ngữ mới vào bảng trên trong quá trình học -->
