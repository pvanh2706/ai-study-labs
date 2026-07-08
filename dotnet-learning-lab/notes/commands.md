# Lệnh .NET thường dùng

> Sổ tra cứu lệnh. Quy ước trong file này: thư mục gốc solution là `dotnet-learning-lab/src/`.

## Kiểm tra môi trường

### `dotnet --version`

- **Dùng để:** Xem version SDK đang dùng (máy này có 8/9/10, mặc định 10).
- **Chạy ở:** Bất kỳ đâu.
- **Ví dụ:** `dotnet --version` → `10.0.101`

## Tạo solution và project

### `dotnet new sln`

- **Dùng để:** Tạo file solution (.sln) — "cái hộp" chứa nhiều project.
- **Chạy ở:** Thư mục sẽ chứa solution (`src/`).
- **Ví dụ:** `dotnet new sln -n DotnetLearning`

### `dotnet new webapi`

- **Dùng để:** Tạo project ASP.NET Core Web API.
- **Chạy ở:** `src/`.
- **Ví dụ:** `dotnet new webapi -n DotnetLearning.Api --use-controllers` (flag để dùng controller thay vì minimal API — phù hợp mục tiêu học của repo này)

### `dotnet new classlib`

- **Dùng để:** Tạo class library — project chứa code thuần, không tự chạy được (Domain, Application, Infrastructure).
- **Chạy ở:** `src/`.
- **Ví dụ:** `dotnet new classlib -n DotnetLearning.Domain`

### `dotnet new xunit`

- **Dùng để:** Tạo project unit test dùng xUnit.
- **Chạy ở:** `src/`.
- **Ví dụ:** `dotnet new xunit -n DotnetLearning.Tests`

### `dotnet sln add`

- **Dùng để:** Thêm project vào solution — để `dotnet build` ở gốc build được tất cả.
- **Chạy ở:** `src/` (nơi có file .sln).
- **Ví dụ:** `dotnet sln add DotnetLearning.Api/DotnetLearning.Api.csproj`

### `dotnet add reference`

- **Dùng để:** Cho project này "nhìn thấy" code của project kia.
- **Chạy ở:** `src/` (chỉ rõ project nguồn) hoặc trong thư mục project nguồn.
- **Ví dụ:** `dotnet add DotnetLearning.Application reference DotnetLearning.Domain`

## Build và chạy

### `dotnet restore`

- **Dùng để:** Tải các NuGet package mà project khai báo. `build`/`run` thường tự restore, nhưng chạy tay khi vừa clone repo hoặc nghi lỗi package.
- **Chạy ở:** `src/`.
- **Ví dụ:** `dotnet restore`

### `dotnet build`

- **Dùng để:** Biên dịch toàn bộ solution — cách nhanh nhất kiểm tra code có lỗi cú pháp/type không.
- **Chạy ở:** `src/` (build cả solution) hoặc thư mục 1 project.
- **Ví dụ:** `dotnet build`

### `dotnet run`

- **Dùng để:** Build + chạy một project chạy được (Api).
- **Chạy ở:** `src/` với `--project`, hoặc trong thư mục project.
- **Ví dụ:** `dotnet run --project DotnetLearning.Api`

### `dotnet test`

- **Dùng để:** Chạy toàn bộ unit test.
- **Chạy ở:** `src/` (chạy mọi project test trong solution).
- **Ví dụ:** `dotnet test`

## Entity Framework Core (từ Giai đoạn 3)

> Cần cài tool một lần: `dotnet tool install --global dotnet-ef`
> DbContext nằm ở Infrastructure, startup là Api → luôn cần 2 flag như ví dụ.

### `dotnet ef migrations add`

- **Dùng để:** Tạo migration — "bản ghi thay đổi" cấu trúc database từ code.
- **Chạy ở:** `src/`.
- **Ví dụ:** `dotnet ef migrations add InitialCreate --project DotnetLearning.Infrastructure --startup-project DotnetLearning.Api`

### `dotnet ef database update`

- **Dùng để:** Áp các migration chưa chạy vào database thật.
- **Chạy ở:** `src/`.
- **Ví dụ:** `dotnet ef database update --project DotnetLearning.Infrastructure --startup-project DotnetLearning.Api`

## Deploy (Giai đoạn 10)

### `dotnet publish`

- **Dùng để:** Đóng gói app thành bản chạy production (đưa lên IIS).
- **Chạy ở:** `src/`.
- **Ví dụ:** `dotnet publish DotnetLearning.Api -c Release -o ./publish`

---

<!-- Bổ sung lệnh mới bên dưới khi học đến -->
