# Lỗi thường gặp khi học/làm .NET

> Sổ tra cứu lỗi. Khi gặp lỗi: đọc thông báo lỗi → tra file này → tự thử → mới hỏi AI. Gặp lỗi mới chưa có trong file thì **bổ sung vào** theo cùng format.

---

## 1. Sai connection string

**Dấu hiệu:** App chạy nhưng chạm tới database là exception: `SqlException: A network-related or instance-specific error...` hoặc `Login failed for user...`

**Nguyên nhân thường gặp:** Sai tên server/instance (`.\SQLEXPRESS` vs `localhost`), sai tên database, thiếu `TrustServerCertificate=True` (SQL Server mới), sai user/password, hoặc app đọc nhầm file appsettings của môi trường khác.

**Cách kiểm tra:** Copy connection string ra, kết nối thử bằng SSMS/Azure Data Studio với đúng thông tin đó. Log giá trị connection string app đang thực sự dùng (che password).

**Cách sửa:** Sửa từng phần theo kết quả kiểm tra. Với SQL Server local mặc định: `Server=localhost;Database=InvoiceDb;Trusted_Connection=True;TrustServerCertificate=True`.

**Ghi chú thực tế:** 90% lỗi connection string là môi trường (dev/staging/prod) đọc nhầm file cấu hình. Luôn kiểm tra `ASPNETCORE_ENVIRONMENT` trước khi nghi ngờ code.

---

## 2. Không inject service vào DI container

**Dấu hiệu:** `InvalidOperationException: Unable to resolve service for type 'X' while attempting to activate 'Y'` ngay khi gọi endpoint.

**Nguyên nhân thường gặp:** Quên dòng `builder.Services.AddScoped<IX, X>()` trong `Program.cs`.

**Cách kiểm tra:** Đọc kỹ message — nó nói rõ type nào không resolve được và ai đang cần nó. Tìm trong `Program.cs` xem type đó đã đăng ký chưa.

**Cách sửa:** Đăng ký service với lifetime phù hợp (thường là Scoped cho service có dùng DbContext).

**Ghi chú thực tế:** Lỗi này là "nghi thức nhập môn" — ai cũng gặp. Đọc được message này thành thạo là đã hiểu DI một nửa.

---

## 3. Quên đăng ký DbContext

**Dấu hiệu:** Giống lỗi 2 nhưng type không resolve được là `AppDbContext`.

**Nguyên nhân thường gặp:** Chưa gọi `builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlServer(...))`.

**Cách kiểm tra:** Tìm `AddDbContext` trong `Program.cs`.

**Cách sửa:** Thêm đăng ký + connection string. Nhớ cài package `Microsoft.EntityFrameworkCore.SqlServer` cho project chứa DbContext.

**Ghi chú thực tế:** DbContext luôn là Scoped — đừng đổi thành Singleton (sẽ dính lỗi concurrency rất khó debug).

---

## 4. Migration không chạy

**Dấu hiệu:** `dotnet ef migrations add` báo `No project was found`, `Unable to create an object of type 'AppDbContext'`, hoặc `dotnet ef` không phải lệnh hợp lệ.

**Nguyên nhân thường gặp:** (a) Chưa cài tool: `dotnet tool install --global dotnet-ef`; (b) chạy sai thư mục; (c) DbContext nằm ở project khác với startup project — thiếu `--project`/`--startup-project`; (d) thiếu package `Microsoft.EntityFrameworkCore.Design` ở startup project.

**Cách kiểm tra:** `dotnet ef --version` xem tool có chưa. Đọc message — nó nói rõ thiếu gì.

**Cách sửa:** Ví dụ trong solution này (chạy từ thư mục `src/`):
`dotnet ef migrations add InitialCreate --project DotnetLearning.Infrastructure --startup-project DotnetLearning.Api`

**Ghi chú thực tế:** Ghi hẳn lệnh migration đầy đủ của project vào `notes/commands.md` — gõ lại từ trí nhớ rất dễ sai `--project`.

---

## 5. Lỗi CORS

**Dấu hiệu:** Gọi API từ frontend (browser) bị chặn, console báo `blocked by CORS policy`. Gọi bằng Postman thì lại được.

**Nguyên nhân thường gặp:** Chưa cấu hình CORS, hoặc `UseCors` đặt sai vị trí trong pipeline, hoặc origin frontend không nằm trong danh sách cho phép.

**Cách kiểm tra:** CORS là cơ chế của **browser** — Postman gọi được mà browser không được thì gần như chắc chắn là CORS. Xem tab Network: request OPTIONS (preflight) trả gì.

**Cách sửa:** `AddCors` với policy rõ ràng, `UseCors` đặt trước `UseAuthorization`. Dev có thể cho phép origin của Vite (`http://localhost:5173`).

**Ghi chú thực tế:** Đừng `AllowAnyOrigin` ở production. Và nhớ: lỗi CORS hiển thị ở frontend nhưng sửa ở backend.

---

## 6. Lỗi 401 Unauthorized

**Dấu hiệu:** Endpoint có `[Authorize]` trả 401 dù "tôi đã đăng nhập rồi mà".

**Nguyên nhân thường gặp:** Không gửi header `Authorization: Bearer <token>`; token hết hạn; sai secret key giữa nơi phát và nơi validate; `UseAuthentication()` bị thiếu hoặc đặt sau `UseAuthorization()`.

**Cách kiểm tra:** Dán token vào jwt.io xem nội dung + hạn. Kiểm tra thứ tự middleware trong `Program.cs`. Bật log chi tiết của JwtBearer để xem lý do reject.

**Cách sửa:** Theo nguyên nhân tìm được. Thứ tự chuẩn: `UseAuthentication()` → `UseAuthorization()`.

**Ghi chú thực tế:** 401 = "anh là ai tôi không biết" (chưa xác thực). So sánh với 403 bên dưới.

---

## 7. Lỗi 403 Forbidden

**Dấu hiệu:** Đã đăng nhập, token hợp lệ, nhưng endpoint trả 403.

**Nguyên nhân thường gặp:** Token thiếu claim role mà endpoint yêu cầu (`[Authorize(Roles = "Admin")]`); hoặc claim type role trong token không khớp với claim type mà framework mong đợi.

**Cách kiểm tra:** Dán token vào jwt.io, xem claim role có không, tên claim là gì (`role` vs `http://schemas.microsoft.com/ws/2008/06/identity/claims/role`).

**Cách sửa:** Phát token với đúng claim role; hoặc cấu hình `RoleClaimType` khi validate.

**Ghi chú thực tế:** 403 = "tôi biết anh là ai, nhưng anh không đủ quyền". Phân biệt 401/403 giúp debug nhanh gấp đôi.

---

## 8. Lỗi circular dependency

**Dấu hiệu:** `A circular dependency was detected for the service of type 'X'` khi resolve service; hoặc 2 project reference lẫn nhau thì build fail luôn.

**Nguyên nhân thường gặp:** ServiceA inject ServiceB, ServiceB lại inject ServiceA — thường là dấu hiệu chia trách nhiệm chưa đúng.

**Cách kiểm tra:** Đọc message, vẽ chuỗi phụ thuộc ra giấy.

**Cách sửa:** Tách phần logic chung ra service thứ ba mà cả hai cùng dùng; hoặc xem lại — có khi hai service nên là một.

**Ghi chú thực tế:** Đừng sửa bằng cách inject `IServiceProvider` rồi resolve tay — đó là giấu bệnh, không phải chữa bệnh.

---

## 9. Lỗi null reference

**Dấu hiệu:** `NullReferenceException: Object reference not set to an instance of an object` — thường ở runtime, đôi khi rất xa nơi gây lỗi thật.

**Nguyên nhân thường gặp:** `FirstOrDefault` trả null mà không kiểm tra; navigation property chưa `Include` (xem lỗi 11); DTO map thiếu field; quên khởi tạo List.

**Cách kiểm tra:** Đọc stack trace tìm đúng dòng; xem biến nào có thể null tại dòng đó. Bật nullable reference types để compiler cảnh báo sớm.

**Cách sửa:** Kiểm tra null ngay sau khi lấy dữ liệu (`if (customer is null) return NotFound();`) — guard clause sớm, đừng để null trôi sâu vào logic.

**Ghi chú thực tế:** Warning CS8600/CS8602 là bạn, đừng tắt. Sửa warning lúc code rẻ hơn nhiều lần sửa NullReferenceException lúc chạy.

---

## 10. Lỗi async/await

**Dấu hiệu:** App treo (deadlock), hoặc exception "nuốt mất" không thấy đâu, hoặc data chưa kịp có đã dùng.

**Nguyên nhân thường gặp:** Gọi `.Result`/`.Wait()` trên Task (deadlock); `async void` (exception không bắt được); quên `await` (fire-and-forget ngoài ý muốn — compiler có warning CS4014).

**Cách kiểm tra:** Tìm `.Result`, `.Wait()`, `async void` trong code. Để ý warning "call is not awaited".

**Cách sửa:** Async từ đầu đến cuối ("async all the way"): controller action là `async Task<IActionResult>`, mọi tầng dưới cũng async, luôn `await`.

**Ghi chú thực tế:** `async void` chỉ hợp lệ cho event handler — trong Web API coi như cấm tuyệt đối.

---

## 11. Lỗi tracking của Entity Framework

**Dấu hiệu:** (a) `The instance of entity type 'X' cannot be tracked because another instance with the same key value is already being tracked`; (b) sửa entity mà `SaveChanges` không lưu gì; (c) navigation property null dù DB có data.

**Nguyên nhân thường gặp:** (a) attach 2 instance cùng Id trong 1 DbContext; (b) entity lấy bằng `AsNoTracking` rồi sửa — EF không theo dõi; (c) quên `Include` khi query quan hệ.

**Cách kiểm tra:** Xem entity được lấy bằng query nào (có `AsNoTracking` không, có `Include` không); trace vòng đời DbContext.

**Cách sửa:** Đọc-để-hiển-thị → dùng `AsNoTracking`. Đọc-để-sửa → tracking mặc định, lấy entity rồi sửa property rồi `SaveChangesAsync`. Cần quan hệ → `Include` tường minh.

**Ghi chú thực tế:** Quy tắc nhớ nhanh: **GET dùng AsNoTracking, PUT/POST dùng tracking.** Hiểu lỗi này là hiểu một nửa EF Core.

---

## 12. Lỗi deploy IIS

**Dấu hiệu:** Site trả `HTTP Error 500.19`, `500.30 - ASP.NET Core app failed to start`, hoặc `502.5 - Process Failure`.

**Nguyên nhân thường gặp:** 500.19 → chưa cài ASP.NET Core Hosting Bundle hoặc web.config hỏng. 500.30/502.5 → app crash lúc start: sai connection string production, thiếu biến môi trường, sai version runtime.

**Cách kiểm tra:** Bật stdout log trong web.config (`stdoutLogEnabled="true"`) rồi đọc file log; xem Windows Event Viewer → Application. Chạy `dotnet DotnetLearning.Api.dll` trực tiếp trong thư mục publish — lỗi sẽ hiện thẳng ra console.

**Cách sửa:** Theo log. Checklist nhanh: Hosting Bundle đã cài? App Pool để No Managed Code? appsettings.Production.json đúng chưa? Quyền thư mục cho App Pool identity?

**Ghi chú thực tế:** Mẹo số 1 khi IIS "im lặng": chạy dll trực tiếp bằng `dotnet` trong thư mục publish — 5 giây thấy ngay lỗi mà IIS giấu.

---

<!-- Bổ sung lỗi mới bên dưới theo cùng format -->
