namespace DotnetLearning.Domain.Entities;

public class Product
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;

    // Tiền tệ luôn dùng decimal — sẽ giải thích kỹ ở Bài 01 (C# Core)
    public decimal UnitPrice { get; set; }
}
