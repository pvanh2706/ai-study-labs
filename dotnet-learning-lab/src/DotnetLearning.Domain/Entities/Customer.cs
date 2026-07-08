namespace DotnetLearning.Domain.Entities;

// Entity mẫu ban đầu — cố tình đơn giản để định hướng học.
// Bài 03 (EF Core) sẽ bổ sung navigation property và cấu hình quan hệ.
public class Customer
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? Phone { get; set; }
}
