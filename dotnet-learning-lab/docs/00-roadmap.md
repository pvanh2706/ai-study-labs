# Roadmap học .NET — Mini Invoice Management API

> 11 giai đoạn, học tuần tự, chậm mà chắc. Mỗi giai đoạn build thêm một phần của project **Mini Invoice Management API** — đến cuối roadmap, project chạy thật và deploy được lên IIS.
>
> Solution trong `src/` đã dựng sẵn khung 5 project (Api / Domain / Application / Infrastructure / Tests) nhưng **gần như rỗng** — mỗi giai đoạn tự tay code thêm vào.

## Tổng quan

| # | Giai đoạn | Tài liệu | Bài tập | Thời gian gợi ý | Trạng thái |
| --- | --- | --- | --- | --- | --- |
| 1 | Ôn lại C# Core | [01-csharp-core.md](01-csharp-core.md) | `exercises/01-csharp-core` | 1 tuần | ⬜ |
| 2 | ASP.NET Core Web API | [02-aspnet-core-web-api.md](02-aspnet-core-web-api.md) | `exercises/02-api-crud` | 1 tuần | ⬜ |
| 3 | EF Core + SQL Server | [03-entity-framework-core.md](03-entity-framework-core.md) | `exercises/03-ef-core` | 1–1.5 tuần | ⬜ |
| 4 | Business Logic và Service Layer | [05-clean-architecture.md](05-clean-architecture.md) (phần Service Layer) | `exercises/04-business-logic` | 1–1.5 tuần | ⬜ |
| 5 | Dependency Injection | [04-dependency-injection.md](04-dependency-injection.md) | (lồng trong giai đoạn 4–6) | 3–4 ngày | ⬜ |
| 6 | Validation và Error Handling | [06-validation-error-handling.md](06-validation-error-handling.md) | (mở rộng API hiện có) | 1 tuần | ⬜ |
| 7 | Authentication và Authorization | [07-authentication-authorization.md](07-authentication-authorization.md) | `exercises/05-auth` | 1 tuần | ⬜ |
| 8 | Logging và Background Service | [09-logging.md](09-logging.md) + [08-background-service.md](08-background-service.md) | (thêm vào project chính) | 1 tuần | ⬜ |
| 9 | Unit Test | [10-testing.md](10-testing.md) | `exercises/06-testing` | 1 tuần | ⬜ |
| 10 | Deploy IIS | [11-deployment-iis.md](11-deployment-iis.md) | (deploy project thật) | 3–4 ngày | ⬜ |
| 11 | Refactor sang Clean Architecture cơ bản | [05-clean-architecture.md](05-clean-architecture.md) (toàn bộ) | (refactor project chính) | 1 tuần | ⬜ |

> 📌 Ghi chú cấu trúc: giai đoạn 4 và 11 dùng chung tài liệu `05-clean-architecture.md` — giai đoạn 4 chỉ học phần Service Layer + Repository ở mức vừa phải; giai đoạn 11 quay lại học trọn vẹn và refactor. Học 2 lần cùng một tài liệu là chủ đích: lần đầu để dùng, lần sau để hiểu sâu.

---

## Giai đoạn 1: Ôn lại C# Core

**Mục tiêu:** Củng cố C# đủ chắc để không vướng khi học các phần sau.

**Kiến thức cần học:**

- Class, object, property, constructor
- Value type vs reference type
- Nullable reference types (`string?`) — hiểu warning CS8618
- Collection: `List<T>`, `Dictionary<TKey, TValue>`
- LINQ: `Where`, `Select`, `FirstOrDefault`, `Sum`, `GroupBy`, `OrderBy`
- `async`/`await`, `Task<T>` ở mức thực tế
- Exception cơ bản
- `decimal` cho tiền tệ (vì sao không dùng `double`)

**Kết quả cần đạt:** Tự viết được các hàm xử lý danh sách customer/invoice bằng LINQ; hiểu code async trong controller sau này.

**Bài tập:** `exercises/01-csharp-core` — xử lý danh sách hóa đơn bằng LINQ (lọc, nhóm, tính tổng) chạy trong console/xunit, chưa cần API.

**Checklist hoàn thành:**

- [ ] Giải thích được value type vs reference type với ví dụ Customer
- [ ] Dùng được 6 method LINQ phổ biến không cần tra
- [ ] Giải thích được vì sao tiền dùng `decimal`
- [ ] Viết được hàm async đúng (không `.Result`, không `async void`)
- [ ] Hoàn thành bài tập + commit

---

## Giai đoạn 2: Làm quen lại ASP.NET Core Web API

**Mục tiêu:** Hiểu vòng đời một request và tự tạo được API CRUD đơn giản (chưa có database).

**Kiến thức cần học:**

- Cấu trúc project Web API, `Program.cs`
- Controller, action, routing
- HTTP method: GET/POST/PUT/DELETE, status code
- Model binding: route param, query string, body
- DTO vs Entity — vì sao phải tách
- Trả response đúng chuẩn: `Ok`, `NotFound`, `BadRequest`, `CreatedAtAction`
- Test API bằng Swagger / file `.http`

**Kết quả cần đạt:** API CRUD Customer chạy được với dữ liệu in-memory (List tĩnh), có DTO riêng.

**Bài tập:** `exercises/02-api-crud` — tự code CustomerController CRUD in-memory; mức nâng cao: thêm ProductController.

**Checklist hoàn thành:**

- [ ] Giải thích được request đi từ đâu đến đâu trong pipeline
- [ ] CRUD Customer hoạt động đủ 4 method, đúng status code
- [ ] Có DTO riêng, không trả Entity trực tiếp
- [ ] Hiểu vì sao GET không có body, POST trả 201
- [ ] Commit

---

## Giai đoạn 3: Entity Framework Core + SQL Server

**Mục tiêu:** Kết nối database thật, hiểu migration và các thao tác dữ liệu cơ bản.

**Kiến thức cần học:**

- DbContext, DbSet, connection string
- Migration: tạo, chạy, rollback
- Quan hệ 1-n: Customer–Invoice, Invoice–InvoiceItem (navigation property)
- CRUD với EF Core: `Add`, `Find`, `Update`, `Remove`, `SaveChangesAsync`
- `Include` để load quan hệ
- Tracking vs `AsNoTracking`
- Async query: `ToListAsync`, `FirstOrDefaultAsync`

**Kết quả cần đạt:** CustomerController chuyển từ in-memory sang SQL Server thật; database có đủ 4 bảng với quan hệ đúng.

**Bài tập:** `exercises/03-ef-core` — hoàn thiện navigation property cho 4 entity, tạo migration đầu tiên, seed data mẫu.

**Checklist hoàn thành:**

- [ ] Migration chạy được, database tạo đúng 4 bảng + khóa ngoại
- [ ] CRUD Customer đọc/ghi SQL Server thật
- [ ] Giải thích được tracking vs no-tracking
- [ ] Biết xem SQL mà EF sinh ra (logging)
- [ ] Cập nhật notes/common-errors.md nếu gặp lỗi migration/connection string
- [ ] Commit

---

## Giai đoạn 4: Business Logic và Service Layer

**Mục tiêu:** Tách nghiệp vụ ra khỏi controller — trái tim của project này: **tính tiền hóa đơn**.

**Kiến thức cần học:**

- Vì sao controller không nên chứa nghiệp vụ
- Service Layer: nó giải quyết vấn đề gì / khi nào dùng / khi nào không / áp dụng vào đâu
- Repository Pattern **ở mức vừa phải** (và khi nào DbContext trực tiếp là đủ)
- Thiết kế luồng tính tiền: SubTotal → DiscountAmount → ServiceCharge → TaxAmount → TotalAmount
- Làm tròn tiền tệ, `Math.Round` với `MidpointRounding`

**Kết quả cần đạt:** `InvoiceCalculator` (hoặc `InvoiceService`) tính đúng tổng tiền hóa đơn theo quy tắc nghiệp vụ, tách khỏi controller, sẵn sàng để unit test ở giai đoạn 9.

**Bài tập:** `exercises/04-business-logic` — tự code luồng tính tiền đầy đủ với các case: có/không giảm giá, giảm theo % và theo số tiền, thuế trên phần đã giảm.

**Checklist hoàn thành:**

- [ ] Controller mỏng — chỉ nhận request, gọi service, trả response
- [ ] Logic tính tiền nằm trong class riêng, không phụ thuộc HTTP
- [ ] Trả lời được 4 câu về Service Layer và Repository
- [ ] Tính đúng các case giảm giá/thuế đã định nghĩa
- [ ] Commit

---

## Giai đoạn 5: Dependency Injection

**Mục tiêu:** Hiểu DI container của .NET — thứ mình đã dùng từ giai đoạn 2 mà chưa gọi tên.

**Kiến thức cần học:**

- DI giải quyết vấn đề gì (so sánh với `new` trực tiếp)
- Interface + implementation, đăng ký service
- Lifetime: Transient / Scoped / Singleton — và vì sao DbContext là Scoped
- Constructor injection
- Options Pattern: đọc cấu hình từ `appsettings.json` (ví dụ: tỷ lệ thuế, phí dịch vụ)
- Lỗi thường gặp: quên đăng ký, circular dependency, sai lifetime

**Kết quả cần đạt:** Toàn bộ service/repository của project được inject qua interface; cấu hình thuế/phí đọc từ appsettings bằng Options Pattern (hết hard-code).

**Bài tập:** lồng trong project chính — refactor `InvoiceCalculator` nhận `IOptions<InvoiceSettings>`; thử cố tình sai lifetime để thấy lỗi.

**Checklist hoàn thành:**

- [ ] Giải thích được 3 lifetime với ví dụ cụ thể
- [ ] Không còn `new` service trong controller
- [ ] Tỷ lệ thuế/phí dịch vụ nằm trong appsettings.json
- [ ] Tự gây và tự sửa được lỗi "Unable to resolve service"
- [ ] Commit

---

## Giai đoạn 6: Validation và Error Handling

**Mục tiêu:** API trả lỗi có kiểm soát — không bao giờ để lộ stack trace cho client.

**Kiến thức cần học:**

- Validate input: Data Annotations trước, sau đó FluentValidation (hoặc validation tự viết — chọn một, giải thích trade-off)
- Business validation trong service (khách hàng tồn tại? sản phẩm còn bán?)
- Middleware là gì, pipeline hoạt động thế nào
- Middleware xử lý lỗi toàn cục: bắt exception → log → trả response chuẩn
- Response lỗi thống nhất (ProblemDetails hoặc format tự định nghĩa)
- Phân biệt lỗi 400 (client sai) và 500 (server sai)

**Kết quả cần đạt:** Mọi endpoint validate input; một middleware duy nhất xử lý exception; response lỗi có format thống nhất.

**Bài tập:** mở rộng API hiện có — validate CreateInvoiceRequest (số lượng > 0, khách hàng tồn tại...), viết ErrorHandlingMiddleware.

**Checklist hoàn thành:**

- [ ] Input sai trả 400 kèm message rõ ràng
- [ ] Exception bất ngờ trả 500 với format chuẩn, không lộ stack trace
- [ ] Giải thích được middleware pipeline bằng lời
- [ ] Trả lời 4 câu về FluentValidation (nếu dùng)
- [ ] Commit

---

## Giai đoạn 7: Authentication và Authorization

**Mục tiêu:** Bảo vệ API bằng JWT và phân quyền cơ bản.

**Kiến thức cần học:**

- Authentication vs Authorization — khác nhau thế nào
- JWT: cấu trúc token (header/payload/signature), vì sao server không cần lưu session
- Đăng nhập → phát token; middleware xác thực token
- Claims, Role
- `[Authorize]`, `[Authorize(Roles = "...")]`, `[AllowAnonymous]`
- Lỗi 401 vs 403 — phân biệt và debug
- Lưu secret key đúng cách (không hard-code)

**Kết quả cần đạt:** Endpoint đăng nhập phát JWT; API hóa đơn yêu cầu đăng nhập; một số endpoint chỉ role Admin được gọi.

**Bài tập:** `exercises/05-auth` — tự code luồng login + phân quyền; mức nâng cao: refresh token cơ bản.

**Checklist hoàn thành:**

- [ ] Giải thích được authentication vs authorization
- [ ] Đọc được nội dung JWT tại jwt.io và hiểu từng claim
- [ ] 401 và 403 tái hiện được và giải thích được
- [ ] Secret key nằm trong cấu hình, không nằm trong code
- [ ] Commit

---

## Giai đoạn 8: Logging và Background Service

**Mục tiêu:** Quan sát được app đang làm gì; chạy tác vụ nền xử lý hóa đơn pending.

**Kiến thức cần học:**

- `ILogger<T>`: log level (Debug/Info/Warning/Error), structured logging
- Log ở đâu là đủ — không log rác
- Cấu hình logging trong appsettings
- `BackgroundService` / `IHostedService`: nó giải quyết vấn đề gì / khi nào dùng / khi nào không
- Scoped service trong background service (bẫy kinh điển với DbContext)
- Vòng lặp xử lý + delay + CancellationToken

**Kết quả cần đạt:** Log có ý nghĩa ở các điểm quan trọng (tạo hóa đơn, lỗi); background service định kỳ quét hóa đơn pending và xử lý (ví dụ: chuyển trạng thái, tính lại tổng).

**Bài tập:** thêm vào project chính — `PendingInvoiceProcessor` chạy mỗi 30 giây, log số hóa đơn đã xử lý.

**Checklist hoàn thành:**

- [ ] Biết chọn log level đúng cho từng tình huống
- [ ] Background service chạy, dừng êm khi app shutdown
- [ ] Giải thích được vì sao phải tạo scope để lấy DbContext trong background service
- [ ] Commit

---

## Giai đoạn 9: Unit Test

**Mục tiêu:** Test phần đáng test nhất: **logic tính tiền hóa đơn**.

**Kiến thức cần học:**

- xUnit: `[Fact]`, `[Theory]`, `[InlineData]`
- Arrange – Act – Assert
- Test cái gì trước: business logic thuần (InvoiceCalculator) — vì sao không test controller trước
- Mock dependency ở mức cơ bản (và khi nào không cần mock)
- Đặt tên test có ý nghĩa
- Chạy `dotnet test`, đọc kết quả

**Kết quả cần đạt:** Bộ test phủ các case tính tiền: không giảm giá, giảm %, giảm tiền, thuế, phí dịch vụ, làm tròn, case biên (hóa đơn rỗng, số lượng 0).

**Bài tập:** `exercises/06-testing` — tự viết ≥ 10 test case cho InvoiceCalculator; mức nâng cao: test validation.

**Checklist hoàn thành:**

- [ ] `dotnet test` xanh toàn bộ
- [ ] Có test case biên, không chỉ happy path
- [ ] Tên test đọc lên hiểu ngay đang test gì
- [ ] Giải thích được vì sao logic tách khỏi controller thì dễ test
- [ ] Commit

---

## Giai đoạn 10: Deploy IIS

**Mục tiêu:** Đưa API lên IIS chạy thật trên máy Windows.

**Kiến thức cần học:**

- `dotnet publish`: Framework-dependent vs Self-contained
- Cài ASP.NET Core Hosting Bundle
- Tạo site/App Pool trên IIS, No Managed Code
- `web.config` do publish sinh ra
- Connection string/secret cho môi trường production (appsettings.Production.json, biến môi trường)
- Xem log khi app không chạy (stdout log, Event Viewer)
- Lỗi deploy kinh điển: 500.19, 500.30, 502.5

**Kết quả cần đạt:** API chạy trên IIS local, gọi được bằng browser/Postman, kết nối SQL Server thật.

**Bài tập:** deploy project thật; cố tình gây 1 lỗi cấu hình rồi tự debug bằng log.

**Checklist hoàn thành:**

- [ ] Publish và chạy được trên IIS local
- [ ] Phân biệt được lỗi 500.19 / 500.30 / 502.5
- [ ] Production không dùng connection string dev
- [ ] Cập nhật notes/common-errors.md phần lỗi IIS
- [ ] Commit (kèm ghi chú quy trình deploy)

---

## Giai đoạn 11: Refactor sang Clean Architecture cơ bản

**Mục tiêu:** Nhìn lại toàn bộ project và sắp xếp theo Clean Architecture **cơ bản** — hiểu vì sao, không phải làm theo trend.

**Kiến thức cần học:**

- 4 tầng trong solution này: Domain / Application / Infrastructure / Api — trách nhiệm từng tầng
- Dependency rule: tầng trong không biết tầng ngoài
- Interface đặt ở Application, implementation ở Infrastructure
- Clean Architecture: giải quyết vấn đề gì / khi nào nên / khi nào KHÔNG nên (project nhỏ, CRUD đơn giản) / áp dụng vào đâu trong project này
- Nhận diện over-engineering

**Kết quả cần đạt:** Code hiện tại được sắp về đúng tầng; giải thích được từng file thuộc tầng nào và vì sao.

**Bài tập:** refactor project chính — di chuyển code về đúng project, đảm bảo build + test vẫn xanh sau refactor.

**Checklist hoàn thành:**

- [ ] Vẽ/mô tả được sơ đồ phụ thuộc 4 tầng
- [ ] Domain không reference project nào khác
- [ ] Build + test xanh sau refactor
- [ ] Chỉ ra được ít nhất 1 chỗ mình ĐÃ KHÔNG áp dụng pattern vì không cần (chống over-engineering)
- [ ] Điền tổng kết cuối vào notes/learning-log.md
- [ ] Commit

---

## Nguyên tắc học

1. Chậm mà chắc — không sang giai đoạn mới khi checklist giai đoạn cũ chưa xong.
2. Pattern nào cũng phải trả lời đủ 4 câu (giải quyết gì / khi nào dùng / khi nào không / áp dụng vào đâu).
3. Gặp lỗi: đọc lỗi → tra `notes/common-errors.md` → tự thử → mới hỏi AI. Lỗi mới thì bổ sung vào file.
4. Mỗi buổi học ghi `notes/learning-log.md`; mỗi bài xong thì commit.
