# Source — Mini Invoice Management API

Solution `DotnetLearning.sln` gồm 5 project theo hướng Clean Architecture cơ bản. **Hiện tại gần như rỗng có chủ đích** — mỗi giai đoạn trong [docs/00-roadmap.md](../docs/00-roadmap.md) sẽ tự tay code thêm vào.

## Các project và trách nhiệm

| Project | Vai trò | Hiện có gì |
| --- | --- | --- |
| `DotnetLearning.Api` | Tầng trình bày: controller, middleware, Program.cs | Template webapi mặc định (weatherforecast — sẽ thay ở Bài 02) |
| `DotnetLearning.Domain` | Tầng lõi: entity, quy tắc nghiệp vụ thuần | 4 entity mẫu: Customer, Product, Invoice, InvoiceItem |
| `DotnetLearning.Application` | Nghiệp vụ ứng dụng: service, interface, DTO | Rỗng — bắt đầu code từ Giai đoạn 4 |
| `DotnetLearning.Infrastructure` | Kỹ thuật: EF Core DbContext, repository implementation | Rỗng — bắt đầu code từ Giai đoạn 3 |
| `DotnetLearning.Tests` | Unit test (xUnit) | Template mặc định — dùng từ Giai đoạn 9 (có thể dùng sớm ở bài tập C#) |

## Sơ đồ phụ thuộc (dependency rule: tầng trong không biết tầng ngoài)

```txt
Api ──────────► Application ──► Domain
 │                   ▲             ▲
 └──► Infrastructure ┴─────────────┘
Tests ──► Application, Domain
```

- `Domain` không reference ai — đây là điều bất biến của cả khóa học.
- `Api` reference `Infrastructure` chỉ để đăng ký DI (composition root).

## Lệnh cơ bản (chạy tại thư mục này)

```bash
dotnet build                                # kiểm tra toàn solution
dotnet run --project DotnetLearning.Api    # chạy API
dotnet test                                 # chạy test
```

Đầy đủ hơn: [notes/commands.md](../notes/commands.md)
