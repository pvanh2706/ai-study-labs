# dotnet-learning-lab

Sổ tay học .NET cá nhân — ôn lại và củng cố .NET có hệ thống qua project thực hành **Mini Invoice Management API**.

> ⚠️ Đây không phải project demo code sẵn. Mỗi bài học, **tôi tự code từng phần**. AI đóng vai Senior .NET Mentor kiêm Project Architect: thiết kế lộ trình, hướng dẫn, giao bài tập, review — không code hộ.

---

## 1. Mục tiêu project

- Ôn lại .NET từ nền tảng (C#, ASP.NET Core, EF Core) đến nâng cao vừa đủ (JWT, background service, unit test, deploy IIS).
- Học qua một project nghiệp vụ quen thuộc: **quản lý khách hàng, sản phẩm, hóa đơn, chi tiết hóa đơn, tính tiền** (tiền hàng, giảm giá, phí dịch vụ, thuế, tổng tiền).
- Hiểu **bản chất** mỗi kiến thức và pattern — không chỉ biết dùng.
- Dùng lâu dài như sổ tay: tài liệu trong `docs/`, lỗi thường gặp trong `notes/common-errors.md`, lệnh hay dùng trong `notes/commands.md`.

## 2. Project này dùng để học gì

| Nhóm | Nội dung |
| --- | --- |
| Nền tảng | C# core, ASP.NET Core Web API, EF Core + SQL Server |
| Kiến trúc | DI, Options Pattern, Service Layer, Repository (mức vừa phải), Clean Architecture cơ bản |
| Chất lượng | Validation, middleware xử lý lỗi, logging, unit test cho business logic |
| Bảo mật | JWT authentication, phân quyền cơ bản |
| Vận hành | Background service xử lý hóa đơn pending, deploy IIS |

Nguyên tắc xuyên suốt: **chậm mà chắc, không over-engineering, không dùng nhiều thư viện khi chưa cần.**

## 3. Cách học đề xuất

1. Học theo thứ tự trong [docs/00-roadmap.md](docs/00-roadmap.md) — 11 giai đoạn, không nhảy cóc.
2. Mỗi bài: đọc docs → hiểu vấn đề thực tế → xem ví dụ nhỏ → **tự code phần áp dụng vào project** trong `src/` → làm bài tập trong `exercises/` → tự review → gửi AI review → sửa → commit.
3. Với mỗi pattern/kiến trúc, phải trả lời được 4 câu trước khi dùng:
   - Nó giải quyết vấn đề gì?
   - Khi nào nên dùng?
   - Khi nào **không** nên dùng?
   - Trong project này áp dụng vào đâu?
4. Cuối mỗi buổi học: ghi [notes/learning-log.md](notes/learning-log.md).
5. Gặp lỗi: đọc lỗi → tự đoán nguyên nhân → tra [notes/common-errors.md](notes/common-errors.md) → mới hỏi AI.

## 4. Quy tắc làm việc với AI

- ✅ AI được: giải thích khái niệm theo hướng thực tế, đưa ví dụ code **nhỏ**, giao bài tập, review code, giải thích lỗi (kèm vì sao), gợi ý refactor, cập nhật tài liệu `docs/` khi bắt đầu bài mới.
- ❌ AI không được: implement toàn bộ feature ngay từ đầu, đưa full lời giải khi giao bài, thêm thư viện/pattern khi chưa đến bài học tương ứng, over-engineering.
- **Không copy toàn bộ code từ AI.** Mỗi bài tôi tự code theo hướng dẫn từng bước; đoạn nào lấy từ AI thì phải giải thích lại được từng dòng.
- Mỗi lần thêm kiến thức mới vào project → AI cập nhật tài liệu tương ứng trong `docs/`.

## 5. Cách ghi learning log

Sau mỗi buổi học, thêm một entry vào [notes/learning-log.md](notes/learning-log.md) theo template có sẵn: học gì, hiểu gì, chưa hiểu gì, lỗi gặp, cách xử lý, câu hỏi cần hỏi AI, việc tiếp theo. Entry mới nhất ở trên cùng.

## 6. Cách yêu cầu AI review code

1. Tự review trước theo [notes/review-checklist.md](notes/review-checklist.md).
2. Nói với AI: "Review giúp tôi bài X, các file: ..." (nêu rõ file đã sửa/thêm).
3. AI review theo checklist + chỉ ra **vì sao** chưa tốt, không chỉ sửa hộ.
4. Tôi tự sửa theo review → chạy lại `dotnet build` / `dotnet test` → commit.

Quy ước commit — mỗi bài một (hoặc vài) commit riêng:

```txt
docs: add dotnet learning roadmap
feat: add customer entity and basic api
feat: implement invoice total calculation
test: add unit tests for invoice calculator
refactor: extract invoice service after review
docs: update common errors after ef migration issue
```

## 7. Cách chạy project

```bash
cd src
dotnet restore
dotnet build
dotnet run --project DotnetLearning.Api
```

Chi tiết các lệnh: [notes/commands.md](notes/commands.md). Cấu trúc solution: [src/README.md](src/README.md).

## 8. Checklist tổng

- [ ] Giai đoạn 1 — C# Core
- [ ] Giai đoạn 2 — ASP.NET Core Web API
- [ ] Giai đoạn 3 — EF Core + SQL Server
- [ ] Giai đoạn 4 — Business Logic và Service Layer
- [ ] Giai đoạn 5 — Dependency Injection
- [ ] Giai đoạn 6 — Validation và Error Handling
- [ ] Giai đoạn 7 — Authentication và Authorization
- [ ] Giai đoạn 8 — Logging và Background Service
- [ ] Giai đoạn 9 — Unit Test
- [ ] Giai đoạn 10 — Deploy IIS
- [ ] Giai đoạn 11 — Refactor sang Clean Architecture cơ bản
